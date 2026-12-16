export default function ErrorMessage({ message }) {
  return (
    <div className="error" role="alert">
      <strong>Something went wrong.</strong> {message}
    </div>
  );
}
