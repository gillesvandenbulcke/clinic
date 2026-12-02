
// BOOKING FORM
const booking = document.querySelector('#booking');
const message = document.querySelector('#message');

booking.addEventListener('submit', (event) => {
  event.preventDefault();

  message.textContent =
    'Nothing was sent and nothing was booked: this page cannot take bookings yet.';
});


// PRICE CALCULATOR
const service = document.querySelector('#service');
const repairs = document.querySelector('#repairs');
const total = document.querySelector('#total');

function showEstimate() {
  const count = Math.max(
    0,
    Math.floor(Number(repairs.value) || 0)
  );

  const price = Number(service.value) + count * 5;

  total.textContent = 'EUR ' + price;
}

// Update when the service changes
service.addEventListener('change', showEstimate);

// Update when the number of repairs changes
repairs.addEventListener('input', showEstimate);

// Show the starting price
showEstimate();
