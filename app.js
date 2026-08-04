
        const canvas = document.getElementById('waveCanvas');
        const ctx = canvas.getContext('2d');

        
        const ampInput = document.getElementById('amplitude');
        const waveInput = document.getElementById('wavelength');
        const freqInput = document.getElementById('frequency');

        
        const ampVal = document.getElementById('ampVal');
        const waveVal = document.getElementById('waveVal');
        const freqVal = document.getElementById('freqVal');


        const calcFreq = document.getElementById('calcFreq');
        const calcPeriod = document.getElementById('calcPeriod');
        const calcWave = document.getElementById('calcWave');
        const calcVelocity = document.getElementById('calcVelocity');

        let animationFrameId;
        let timeOffset = 0;

        
        function resizeCanvas() {
            canvas.width = canvas.parentElement.clientWidth - 32;
            canvas.height = 300;
        }

        
        function updateCalculations() {
            const f = parseFloat(freqInput.value);
            const lambda = parseInt(waveInput.value);
            const A = parseInt(ampInput.value);

            
            ampVal.textContent = `${A}px`;
            waveVal.textContent = `${lambda}px`;
            freqVal.textContent = `${f.toFixed(2)} Hz`;

            
            const period = 1 / f;
            const velocity = f * lambda;

            
            calcFreq.textContent = `${f.toFixed(2)} Hz`;
            calcPeriod.textContent = `${period.toFixed(2)} s`;
            calcWave.textContent = `${lambda} m`;
            calcVelocity.textContent = `${velocity.toFixed(0)} m/s`;
        }

        
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const amplitude = parseInt(ampInput.value);
            const wavelength = parseInt(waveInput.value);
            const frequency = parseFloat(freqInput.value);

            
            ctx.beginPath();
            ctx.strokeStyle = '#334155';
            ctx.setLineDash([5, 5]);
            ctx.moveTo(0, canvas.height / 2);
            ctx.lineTo(canvas.width, canvas.height / 2);
            ctx.stroke();
            ctx.setLineDash([]); 

            
            ctx.beginPath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#38bdf8';

            for (let x = 0; x < canvas.width; x++) {

                
                const y = canvas.height / 2 + amplitude * Math.sin((2 * Math.PI * x / wavelength) - timeOffset);
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();

            
            timeOffset += (frequency * 0.1);

            animationFrameId = requestAnimationFrame(draw);
        }

        
        [ampInput, waveInput, freqInput].forEach(input => {
            input.addEventListener('input', updateCalculations);
        });

        window.addEventListener('resize', () => {
            resizeCanvas();
            updateCalculations();
        });

        // Initialize App
        resizeCanvas();
        updateCalculations();
        draw();
    
