/* JavaScript */

// Error handling and logging setup
window.onerror = function(message, source, lineno, colno, error) {
  console.error(`Error: ${message} at ${source}:${lineno}:${colno}`, error);
  // Send error info to logging service
  fetch('/api/logs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message,
      source,
      lineno,
      colno,
      stack: error.stack
    })
  });
};

// Secure messaging example
async function sendMessage(to, message) {
  try {
    const response = await fetch('/api/messages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ to, message })
    });
    if (!response.ok) {
      throw new Error('Failed to send message');
    }
    const data = await response.json();
    console.log('Message sent', data);
  } catch (error) {
    console.error('Error sending message:', error);
  }
}

// Example of using WebRTC for video sessions
async function startTelehealthSession() {
  try {
    const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    const videoElement = document.querySelector('#localVideo');
    videoElement.srcObject = localStream;
  } catch (error) {
    console.error('Error starting video session:', error);
  }
}