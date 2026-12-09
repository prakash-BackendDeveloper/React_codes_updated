onmessage = function (e) {
  // Simulate a heavy task
  let sum = 0;
  for (let i = 0; i < 1e8; i++) {
    sum += i;
  }

  // Send result back to main thread
  postMessage(sum);
};
