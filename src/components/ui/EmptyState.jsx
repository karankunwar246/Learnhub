export default function EmptyState({ title, message, children }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{message}</p>
      {children}
    </div>
  );
}
