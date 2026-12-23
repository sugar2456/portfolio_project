import { expect, test } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the personal portfolio and its primary sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Satoru Ogawa' })).toBeInTheDocument();
  for (const name of ['職務経歴', '経験スキル', '個人開発', '仕事について']) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
  }
  expect(screen.getByText('掲載経歴：2024年10月まで')).toBeInTheDocument();
});

test('keeps the original experience counts and project links', () => {
  render(<App />);
  const languages = screen.getByRole('table', { name: '言語の経験月数' });
  expect(within(languages).getByRole('row', { name: 'C# 43か月' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ソースコード' })).toHaveAttribute(
    'href',
    'https://github.com/sugar2456/vital_data_viewer_app'
  );
  expect(screen.getByRole('link', { name: '使い方・ダウンロード' })).toHaveAttribute(
    'href',
    'https://github.com/sugar2456/vital_data_viewer_app/wiki'
  );
});

test('navigation points to existing sections', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'メインナビゲーション' });
  for (const link of within(nav).getAllByRole('link')) {
    expect(document.getElementById(link.getAttribute('href').slice(1))).toBeInTheDocument();
  }
});
