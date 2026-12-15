import { render, act, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ReelVideo } from "@/components/ReelVideo";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it("loads and plays a reel only while visible and pauses when it leaves", async () => {
  let notify: IntersectionObserverCallback = () => {};
  vi.stubGlobal("IntersectionObserver", class {
    constructor(cb: IntersectionObserverCallback) { notify = cb; }
    observe() {} disconnect() {}
  });
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const { container } = render(<ReelVideo src="/reel.mp4" poster="/poster.jpg" />);
  const video = container.querySelector("video")!;
  expect(video.getAttribute("src")).toBeNull();
  expect(play).not.toHaveBeenCalled();
  await act(async () => notify([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(video.getAttribute("src")).toBe("/reel.mp4");
  expect(play).toHaveBeenCalled();
  await act(async () => video.dispatchEvent(new Event("loadeddata")));
  expect(play).toHaveBeenCalled();
  expect(video.muted).toBe(true);
  pause.mockClear();
  await act(async () => notify([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(pause).toHaveBeenCalled();
});
