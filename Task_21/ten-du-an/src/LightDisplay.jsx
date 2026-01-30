export default function LightDisplay({ color, text }) {
  return (
    <div className={`traffic-light ${color}`}>
      {text}
    </div>
  );
}