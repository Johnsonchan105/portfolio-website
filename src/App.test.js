import { readFileSync } from 'fs';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-ga4', () => ({
  __esModule: true,
  default: { initialize() {}, send() {} },
}));

// Jest stubs out CSS imports, so the stylesheet that hides a FadeInSection until
// it is revealed is added here for toBeVisible to take into account.
const appStyles = readFileSync('src/App.css', 'utf8');

function renderPage() {
  render(
    <>
      <style>{appStyles}</style>
      <App />
    </>
  );
}

test('shows the intro', () => {
  renderPage();

  expect(screen.getByText("Hi! I'm Johnson!")).toBeVisible();
  expect(screen.getByText(/software engineer based in Campbell, CA/)).toBeVisible();
  const contact = screen.getByRole('link', { name: /contact me/i });
  expect(contact).toBeVisible();
  expect(contact).toHaveAttribute('href', 'mailto:chenghchan@gmail.com');
  const resume = screen.getByRole('link', { name: /resume/i });
  expect(resume).toBeVisible();
  expect(resume).toHaveAttribute('href', '/resume.pdf');
});

test('shows the about section', () => {
  renderPage();

  expect(screen.getByText('About Me')).toBeVisible();
  expect(screen.getByText(/I go by Johnson/)).toBeVisible();
  expect(screen.getByText('Kubernetes')).toBeVisible();
  expect(screen.getByText(/rock climbing/)).toBeVisible();
  expect(screen.getByRole('img', { name: 'profile pic' })).toBeVisible();
});

test('shows the experience section', () => {
  renderPage();

  expect(screen.getByText('Experience')).toBeVisible();
  expect(screen.getByRole('tab', { name: 'Robinhood' })).toBeVisible();
  expect(screen.getByRole('tab', { name: 'Applied Materials' })).toBeVisible();
  expect(screen.getByText('12/25 - 06/26')).toBeVisible();
  expect(screen.getByText(/Kafka-based distribution pipeline/)).toBeVisible();
});

test('shows the projects', () => {
  renderPage();

  expect(screen.getByText('Projects')).toBeVisible();
  expect(screen.getByText('AI Job-Search Agent')).toBeVisible();
  expect(screen.getByText(/pulls postings from company ATS boards/)).toBeVisible();
  expect(screen.getByText('Marine Sanctuary Data Visualization Platform')).toBeVisible();
  expect(screen.getByText('Accessible Research Portal')).toBeVisible();
});

test('shows the footer', () => {
  renderPage();

  expect(screen.getByText('Built and Designed by Yours Truly')).toBeVisible();
});
