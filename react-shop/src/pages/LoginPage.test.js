// src/pages/LoginPage.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from './LoginPage';
import authService from '../services/authService';

// 1. Giả lập (mock) service
// (Nói cho Jest biết rằng: Bất cứ khi nào ai đó gọi 'authService', hãy dùng bản giả này)
jest.mock('../services/authService', () => ({
  login: jest.fn(), // Giả lập hàm 'login'
}));

// 2. Hàm 'wrapper' để cung cấp Router
const renderWithRouter = (ui, { route = '/' } = {}) => {
  window.history.pushState({}, 'Test page', route);
  return render(ui, { wrapper: BrowserRouter });
};

// 3. Bộ Test
describe('LoginPage', () => {

  // Test Case 1: Đảm bảo trang render đúng
  test('renders login form correctly', () => {
    // onLoginSuccess là 1 prop bắt buộc, ta truyền 1 hàm mock rỗng
    renderWithRouter(<LoginPage onLoginSuccess={() => {}} />);

    // Tìm các phần tử trên màn hình
    expect(screen.getByText('Đăng nhập')).toBeInTheDocument();
    expect(screen.getByLabelText('Tên đăng nhập')).toBeInTheDocument();
    expect(screen.getByLabelText('Mật khẩu')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Đăng nhập/i })).toBeInTheDocument();
  });

  // Test Case 2: Hiển thị lỗi khi đăng nhập thất bại
  test('shows error message on failed login', async () => {
    // 4. Thiết lập mock: Khi authService.login được gọi, nó sẽ ném ra lỗi
    authService.login.mockRejectedValue(new Error('Sai tên đăng nhập hoặc mật khẩu'));
    
    renderWithRouter(<LoginPage onLoginSuccess={() => {}} />);

    // 5. Giả lập người dùng gõ
    fireEvent.change(screen.getByLabelText('Tên đăng nhập'), { target: { value: 'wronguser' } });
    fireEvent.change(screen.getByLabelText('Mật khẩu'), { target: { value: 'wrongpass' } });

    // 6. Giả lập người dùng nhấn nút
    fireEvent.click(screen.getByRole('button', { name: /Đăng nhập/i }));

    // 7. Chờ đợi (vì hàm handleSubmit là async) và kiểm tra kết quả
    // Tìm element chứa text báo lỗi
    const errorMessage = await screen.findByText('Sai tên đăng nhập hoặc mật khẩu');
    expect(errorMessage).toBeInTheDocument();
    expect(errorMessage).toHaveStyle('color: red');
  });

  // Test Case 3: Gọi onLoginSuccess khi đăng nhập thành công
  test('calls onLoginSuccess on successful login', async () => {
    const mockUser = { username: 'testuser', authorities: ['ROLE_USER'] };
    const mockOnLoginSuccess = jest.fn(); // Tạo 1 hàm 'gián điệp'

    // 4. Thiết lập mock: Khi login, trả về mockUser
    authService.login.mockResolvedValue(mockUser);

    renderWithRouter(<LoginPage onLoginSuccess={mockOnLoginSuccess} />);

    // 5. Giả lập gõ
    fireEvent.change(screen.getByLabelText('Tên đăng nhập'), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText('Mật khẩu'), { target: { value: 'pass123' } });

    // 6. Giả lập nhấn nút
    fireEvent.click(screen.getByRole('button', { name: /Đăng nhập/i }));

    // 7. Chờ và kiểm tra
    // Chờ cho hàm mockOnLoginSuccess được gọi
    await waitFor(() => {
        expect(mockOnLoginSuccess).toHaveBeenCalledTimes(1);
    });
    // Kiểm tra xem nó có được gọi với đúng 'user' không
    expect(mockOnLoginSuccess).toHaveBeenCalledWith(mockUser);
  });

});