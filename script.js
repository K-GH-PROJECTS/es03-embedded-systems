const sessionData = [
["Unit I","Definition, characteristics and applications","CO1"],["Unit I","Embedded system classification and design constraints","CO1"],["Unit I","Embedded system hardware and software architecture","CO1"],["Unit I","Microprocessor versus microcontroller","CO1"],["Unit I","Overview of 8-bit and 32-bit microcontrollers","CO1"],["Unit I","CPU architecture, registers, ALU and control unit","CO1"],["Unit I","Memory organisation: ROM, RAM, Flash and memory map","CO1"],["Unit I","Clock, reset, buses and system resources","CO1"],["Unit I","Development lifecycle and design considerations","CO1"],["Unit I","Application case studies and unit review","CO1"],
["Unit II","Digital input/output ports and pin configuration","CO2"],["Unit II","Switches, LEDs and display interfacing","CO2"],["Unit II","Seven-segment and LCD interfacing concepts","CO2"],["Unit II","Keypad and matrix input interfacing","CO2"],["Unit II","Timers and counters: concepts and configuration","CO2"],["Unit II","Interrupt sources, priority and interrupt handling","CO2"],["Unit II","ADC and DAC fundamentals and interfacing","CO2"],["Unit II","Sensor signal conditioning and basic acquisition","CO2"],["Unit II","Actuator and motor-driver interfacing","CO2"],["Unit II","Hardware integration, debugging and unit review","CO2"],
["Unit III","Embedded C structure, data types and toolchain","CO3"],["Unit III","Bitwise operations, masks and register access","CO3"],["Unit III","GPIO programming and embedded coding practices","CO3"],["Unit III","Polling and interrupt-driven programming","CO3"],["Unit III","Timer programming and delay generation","CO3"],["Unit III","Interrupt service routines and shared data","CO3"],["Unit III","Finite-state machines for embedded applications","CO3"],["Unit III","Real-time system concepts, tasks and deadlines","CO3"],["Unit III","Watchdog timer, fault handling and basic reliability","CO3"],["Unit III","Program testing, debugging and unit review","CO3"],
["Unit IV","Serial communication fundamentals","CO4"],["Unit IV","UART interface and configuration","CO4"],["Unit IV","SPI bus architecture and data transfer","CO4"],["Unit IV","I2C bus architecture, addressing and transactions","CO4"],["Unit IV","Wired communication selection and comparison","CO4"],["Unit IV","Wireless connectivity overview: Bluetooth, Wi-Fi and other options","CO4"],["Unit IV","Sensor interfacing and data acquisition workflow","CO4"],["Unit IV","Actuator control and application integration","CO4"],["Unit IV","System integration, interface testing and troubleshooting","CO4"],["Unit IV","Mini-project design review and unit review","CO4"],
["Unit V","Embedded product development workflow","CO5"],["Unit V","Requirement analysis and block-diagram development","CO5"],["Unit V","Hardware/software partitioning and component selection","CO5"],["Unit V","Power management and low-power design principles","CO5"],["Unit V","Reliability, safety, security and environmental considerations","CO5"],["Unit V","Verification, validation and test planning","CO5"],["Unit V","Performance measurement and result interpretation","CO5"],["Unit V","Case study: monitoring and control application","CO5"],["Unit V","Mini-project demonstration and technical presentation","CO5"],["Unit V","Course revision, integration and summative evaluation","CO5"]
];
const target = document.getElementById('session-table');
if (target) {
  const rows = sessionData.map((s,i)=>`<tr><td>${i+1}</td><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>To be scheduled</td></tr>`).join('');
  target.innerHTML = `<table><thead><tr><th>Session</th><th>Unit</th><th>Topic</th><th>CO</th><th>Date</th></tr></thead><tbody>${rows}</tbody></table>`;
}
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
if (links) links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));


// Open Google's website-translation flow with Marathi selected.
// This avoids embedding Google's retired Website Translator widget.
const marathiTranslate = document.getElementById('marathi-translate');
if (marathiTranslate) {
  const pageUrl = window.location.href.split('#')[0];
  marathiTranslate.href = `https://translate.google.com/translate?sl=auto&tl=mr&u=${encodeURIComponent(pageUrl)}`;
}
