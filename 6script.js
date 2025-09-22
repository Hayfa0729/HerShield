document.addEventListener("DOMContentLoaded", function () {
  const sosBtn = document.getElementById("sosBtn");
  const statusEl = document.getElementById("status");

  sosBtn.addEventListener("click", function () {
    // 1. Check if Geolocation is supported
    if (!navigator.geolocation) {
      alert("Geolocation is not supported in your browser.");
      return;
    }

    // 2. Get current location
    navigator.geolocation.getCurrentPosition(async function (position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      const message = `🚨 SOS! I NEED HELP. My location: https://maps.google.com/?q=${latitude},${longitude}`;

      // Show status and alert
      statusEl.innerText = "SOS Sent!";
      alert(message);

      // 3. Open WhatsApp (user picks contact)
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");

      // 4. Open SMS app (mobile only)
      const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
      window.open(smsUrl, "_blank");

      // 5. Record 10 seconds of audio
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const mediaRecorder = new MediaRecorder(stream);
          let audioChunks = [];

          statusEl.innerText = "Recording audio for 10 seconds...";

          mediaRecorder.ondataavailable = event => {
            audioChunks.push(event.data);
          };

          mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
            const audioUrl = URL.createObjectURL(audioBlob);

            const audio = new Audio(audioUrl);
            audio.play();

            statusEl.innerText = "Audio recording complete. Playing now.";
          };

          mediaRecorder.start();

          setTimeout(() => {
            mediaRecorder.stop();
          }, 10000); // Stop after 10 seconds

        } catch (err) {
          console.error("Microphone error:", err);
          alert("Microphone access denied or unavailable.");
          statusEl.innerText = "Microphone error.";
        }
      } else {
        alert("Audio recording not supported in your browser.");
        statusEl.innerText = "Audio not supported.";
      }

    }, function (error) {
      alert("Unable to retrieve location. Please check GPS permissions.");
      statusEl.innerText = "GPS access denied or unavailable.";
    });
  });
});