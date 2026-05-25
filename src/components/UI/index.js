/**
 * UI компоненты общего назначения
 */
import React from 'react';

/**
 * Компонент кнопки с базовыми стилями
 * @param {string} variant - Вариант кнопки (primary, secondary)
 * @param {Function} onClick - Обработчик клика
 * @param {ReactNode} children - Дочерние элементы
 * @param {Object} props - Остальные пропсы
 */
export const Button = ({ variant = 'primary', onClick, children, ...props }) => {
  const className = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  
  return React.createElement(
    'button',
    { className, onClick, ...props },
    children
  );
};

/**
 * Компонент бейджа статуса
 * @param {string} status - Статус
 * @param {string} color - Цвет бейджа
 * @param {ReactNode} children - Дочерние элементы
 */
export const StatusBadge = ({ status, color, children }) => {
  return React.createElement(
    'span',
    { className: 'status', style: { backgroundColor: color } },
    children
  );
};

/**
 * Компонент карточки
 * @param {ReactNode} children - Дочерние элементы
 * @param {string} className - Дополнительный класс
 * @param {Object} props - Остальные пропсы
 */
export const Card = ({ children, className = '', ...props }) => {
  return React.createElement(
    'div',
    { className: `card ${className}`, ...props },
    children
  );
};
