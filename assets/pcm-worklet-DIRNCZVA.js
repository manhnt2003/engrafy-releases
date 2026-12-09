/* global AudioWorkletProcessor, registerProcessor */
// Chạy trong AudioWorklet: gom kênh 0 thành khối 1600 mẫu (100 ms ở 16 kHz) rồi gửi về luồng chính.
class PcmProcessor extends AudioWorkletProcessor {
  buf = new Float32Array(1600)
  n = 0
  process(inputs) {
    const ch = inputs[0][0]
    if (ch) {
      for (let i = 0; i < ch.length; i++) {
        this.buf[this.n++] = ch[i]
        if (this.n === this.buf.length) {
          this.port.postMessage(this.buf)
          this.buf = new Float32Array(1600)
          this.n = 0
        }
      }
    }
    return true
  }
}
registerProcessor('pcm', PcmProcessor)
