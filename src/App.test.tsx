import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the main heading and a working phone link', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /centralne ogrzewanie/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Zadzwoń teraz' })).toHaveAttribute(
    'href',
    'tel:+48668152243'
  );
});

test('every in-page link points to an existing section', () => {
  const { container } = render(<App />);
  const links = Array.from(container.querySelectorAll('a[href^="#"]'));
  const missing = links
    .map((link) => link.getAttribute('href') as string)
    .filter((href) => !container.querySelector(href));
  expect(links.length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});

test('footer shows the current year', () => {
  render(<App />);
  expect(
    screen.getByText(new RegExp(`© ${new Date().getFullYear()} InstalMax`))
  ).toBeInTheDocument();
});

test('cookie banner stays closed after it is accepted', () => {
  const title = /używa plików cookie/i;
  const { unmount } = render(<App />);
  expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'OK' }));
  expect(screen.queryByRole('heading', { name: title })).toBeNull();

  unmount();
  render(<App />);
  expect(screen.queryByRole('heading', { name: title })).toBeNull();
});
