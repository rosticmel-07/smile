// Скляна картка поверх фото: рейтинг, панель дії, нішевий віджет. tone="dark" — для світлих фото.
export default function GlassCard({ as: Tag = 'div', tone = 'light', className = '', children, ...rest }) {
  return <Tag className={`glass ${tone === 'dark' ? 'glass--dark' : ''} ${className}`} {...rest}>{children}</Tag>;
}
