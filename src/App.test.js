import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('submitting the form displays a snapshot of every entered address field', () => {
  render(<App />);
  const values = { Email: 'student@example.com', Name: 'Alex Student', Address: '160 Kendal Ave', 'Address 2': 'Suite 200', City: 'Toronto', Province: 'Ontario', 'Postal Code': 'M5R 1M3' };
  Object.entries(values).forEach(([label, value]) => fireEvent.change(screen.getByLabelText(label, { exact: true }), { target: { value } }));
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  const results = screen.getByRole('region', { name: 'Submitted information' });
  Object.values(values).forEach(value => expect(within(results).getByText(value, { exact: true })).toBeInTheDocument());
  fireEvent.change(screen.getByLabelText('City', { exact: true }), { target: { value: 'Ottawa' } });
  expect(within(results).getByText('Toronto')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  expect(within(results).getByText('Ottawa')).toBeInTheDocument();
});
