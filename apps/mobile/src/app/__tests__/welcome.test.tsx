import { act, render, screen } from '@testing-library/react-native';
import i18n from '@/i18n';
import WelcomeScreen from '../index';

describe('WelcomeScreen', () => {
  afterEach(async () => {
    await act(() => i18n.changeLanguage('en'));
  });

  it('introduces the marriage-focused purpose in English', async () => {
    await render(<WelcomeScreen />);
    expect(screen.getByText('Get to know the person first')).toBeTruthy();
    expect(screen.getByText(/seeking marriage/)).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Create account' })).toBeTruthy();
  });

  it('renders in Arabic when the language changes', async () => {
    await render(<WelcomeScreen />);
    await act(() => i18n.changeLanguage('ar'));
    expect(screen.getByText('تعرّف على الشخص أولاً')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'إنشاء حساب' })).toBeTruthy();
  });

  it('offers both languages by their native names', async () => {
    await render(<WelcomeScreen />);
    expect(screen.getByRole('radio', { name: 'English' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'العربية' })).toBeTruthy();
  });
});
