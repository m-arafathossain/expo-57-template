import { render, screen } from '@testing-library/react-native';

import HomeScreen from '@/features/home/screens/HomeScreen';

describe('HomeScreen', () => {
  it('renders the home text', async () => {
    await render(<HomeScreen />);
    expect(screen.getByText('HomeScreen')).toBeTruthy();
  });

  it('renders without crashing', async () => {
    const { toJSON } = await render(<HomeScreen />);
    expect(toJSON()).toBeTruthy();
  });

  it('matches snapshot', async () => {
    const { toJSON } = await render(<HomeScreen />);
    expect(toJSON()).toMatchSnapshot();
  });
});
