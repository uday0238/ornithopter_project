const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const mech=document.querySelector('#mechanism'), flap=document.querySelector('#flap'), statusText=document.querySelector('#status'), speed=document.querySelector('#speed'), speedValue=document.querySelector('#speed-value');
let running=false;
function updateSpeed(){const duration=(2/Number(speed.value)).toFixed(2)+'s';mech.querySelectorAll('.gear').forEach(g=>g.style.animationDuration=duration);mech.querySelector('.wing-lines').style.animationDuration=(1/Number(speed.value)).toFixed(2)+'s';speedValue.textContent=Number(speed.value).toFixed(1)+'×'}
flap.addEventListener('click',()=>{running=!running;mech.classList.toggle('is-running',running);flap.textContent=running?'Ⅱ PAUSE FLAPPING':'▶ START FLAPPING';statusText.textContent=running?'● RUNNING':'● PAUSED';updateSpeed()});
speed.addEventListener('input',updateSpeed);
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');mech.classList.toggle('exploded',tab.dataset.view==='exploded')}));
const assembly=[
['Stand & baseplate mounting','Insert the lower tongue of the S-curved support column into the baseplate boss. Seat the upper cradle into the motor housing socket and verify that the stand is perpendicular.'],
['Motor housing & chassis','Position the 5V DC TT motor in its housing. Align the chassis with the support column and secure the mounting points without overtightening.'],
['Spur gear installation','Mount the central 10-tooth pinion and the two 30-tooth spur gears. Check tooth engagement, shaft alignment and free rotation.'],
['Crank pins & pushrods','Fit the eccentric crank pins to the driven gears. Connect the pushrods and confirm that both sides move without binding.'],
['Wing rocker installation','Attach the left and right wing rockers to their pivots. Connect the linkage ends and check for mirrored, synchronized movement.'],
['Wiring & powered test','Connect the motor to a regulated 5V supply. Start at low power and inspect gear meshing, fasteners, vibration and wing clearance.']
];
let step=0;const list=document.querySelector('#assembly-list'), label=document.querySelector('#step-label'), title=document.querySelector('#step-title'), desc=document.querySelector('#step-description');
function renderStep(){list.innerHTML='';assembly.forEach((item,i)=>{const b=document.createElement('button');b.className='assembly-item'+(i===step?' active':'');b.innerHTML=`<span>0${i+1}</span>${item[0]}`;b.addEventListener('click',()=>{step=i;renderStep()});list.appendChild(b)});label.textContent=`ASSEMBLY STEP 0${step+1}`;title.textContent=assembly[step][0];desc.textContent=assembly[step][1];document.querySelector('#prev-step').disabled=step===0;document.querySelector('#next-step').disabled=step===assembly.length-1}
document.querySelector('#prev-step').addEventListener('click',()=>{step=Math.max(0,step-1);renderStep()});document.querySelector('#next-step').addEventListener('click',()=>{step=Math.min(assembly.length-1,step+1);renderStep()});renderStep();