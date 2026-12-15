import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ArubaStoreMap, ARUBA_STORES } from '@/components/ArubaStoreMap';

afterEach(() => { cleanup(); vi.unstubAllEnvs(); delete window.google; });

it('shows no details until a pin is clicked, then shows that store and its logo', () => {
  vi.stubEnv('VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY', 'test');
  const clicks: Array<() => void> = [];
  let closePopup = () => {};
  class MapMock { fitBounds() {} panTo() {} setZoom() {} }
  class MarkerMock {
    setMap() {} setIcon() {} setZIndex() {}
    addListener(_event: string, fn: () => void) { clicks.push(fn); }
  }
  class InfoMock {
    host: HTMLElement;
    constructor(opts: Record<string, unknown>) { this.host = opts['content'] as HTMLElement; }
    open() { document.body.append(this.host); }
    close() { this.host.remove(); }
    addListener(_event: string, fn: () => void) { closePopup = fn; }
  }
  window.google = { maps: {
    Map: MapMock, Marker: MarkerMock, InfoWindow: InfoMock,
    LatLngBounds: class { extend() {} }, Size: class {}, Point: class {},
  } };
  render(<ArubaStoreMap />);
  expect(screen.queryByRole('link', { name: 'Directions' })).toBeNull();
  ARUBA_STORES.forEach((store, index) => {
    act(() => clicks[index]!());
    expect(screen.getByText(store.address)).toBeTruthy();
    expect(screen.getByRole('img', { name: store.shortName }).getAttribute('src')).toBe(store.logo);
    expect(screen.getByRole('link', { name: 'Directions' }).getAttribute('href')).toContain(store.placeId);
    expect(screen.getAllByRole('region')).toHaveLength(1);
  });
  act(() => closePopup());
  expect(screen.queryByRole('link', { name: 'Directions' })).toBeNull();
});
