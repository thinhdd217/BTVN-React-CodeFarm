function LightDisplay({ light }) {
  // Xác định màu và chữ hiển thị dựa trên trạng thái
  let displayText = '';
  let color = '';

  if (light === 'red') {
    displayText = 'Red';
    color = 'red';
  } else if (light === 'yellow') {
    displayText = 'Yellow';
    color = 'orange';
  } else if (light === 'green') {
    displayText = 'Green';
    color = 'green';
  }

  return (
    <div style={{
      margin: '40px auto',
      width: '180px',
      height: '180px',
      backgroundColor: color,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '32px',
      fontWeight: 'bold',
      boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
      border: '8px solid #333'
    }}>
      {displayText}
    </div>
  );
}

export default LightDisplay;