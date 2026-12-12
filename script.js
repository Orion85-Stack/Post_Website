
function toggleMenu(forceState) {
  const nav = document.getElementById('primary-navigation');
  const button = document.getElementById('mobile-menu');
  if (!nav || !button) return;

  const shouldOpen = typeof forceState === 'boolean'
    ? forceState
    : !nav.classList.contains('open');

  nav.classList.toggle('open', shouldOpen);
  button.setAttribute('aria-expanded', String(shouldOpen));
  button.setAttribute(
    'aria-label',
    shouldOpen ? 'Close navigation menu' : 'Open navigation menu'
  );
  button.querySelector('.menu-icon').textContent = shouldOpen ? '×' : '☰';
}

function closeMenu() {
  toggleMenu(false);
}

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('primary-navigation');
  const menuButton = document.getElementById('mobile-menu');

  if (nav) {
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      closeModal();
    }
  });

  document.addEventListener('click', event => {
    if (
      nav &&
      menuButton &&
      nav.classList.contains('open') &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 950) closeMenu();
  });
});

function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200)}
function openModal(type){let c=document.getElementById('modal-content');if(type==='account'){c.innerHTML=`<div class="eyebrow">Your little corner</div><h2>Welcome back</h2><p>This is a preview of the future subscriber sign-in. Account creation and authentication are not connected yet.</p><div class="field"><label>Email address</label><input type="email" placeholder="you@example.com"></div><div class="field"><label>Password</label><input type="password" placeholder="Your password"></div><button class="btn" onclick="toast('Demo only — customer accounts will be added in a later stage.');closeModal()">Sign in (preview)</button> <button class="btn outline" onclick="toast('Registration will be added in a later stage.');closeModal()">Create account</button>`}else{c.innerHTML=`<div class="eyebrow">Studio administration</div><h2>Admin dashboard</h2><p>A preview of the private workspace for managing your creative business.</p><div class="dashboard"><div class="dash-side"><div>Overview</div><div>Artwork</div><div>Collections</div><div>Subscribers</div><div>Orders</div><div>Mailing batches</div><div>Settings</div></div><div class="dash-main"><h3 style="margin-top:0">Good morning, Artist</h3><div class="dash-stats"><div class="stat"><strong>128</strong><span>Sample subscribers</span></div><div class="stat"><strong>03</strong><span>Active collections</span></div><div class="stat"><strong>42</strong><span>Letters to prepare</span></div></div><h3 style="font-size:20px;margin-top:24px">This month's checklist</h3><p>✓ Review artwork &nbsp; · &nbsp; ✓ Prepare collection &nbsp; · &nbsp; ○ Export mailing list</p><button class="btn" onclick="toast('Admin tools will be connected during development.');closeModal()">Close preview</button></div></div>`}document.getElementById('modal').classList.add('show')}
function closeModal(){document.getElementById('modal').classList.remove('show')}
function setCurrency(v){document.querySelectorAll('.price').forEach(p=>{let key=v==='zar'?'zar':v==='usd'?'usd':'eur';let val=p.dataset[key];p.innerHTML=val+' <small>/ month</small>'})}
function choosePlan(name){document.getElementById('modal-content').innerHTML=`<div class="eyebrow">A lovely choice</div><h2>${name}</h2><p>You've selected this sample monthly subscription. In the finished website, the next step will be secure checkout, delivery details and account creation.</p><div class="field"><label>Delivery country</label><select><option>South Africa</option><option>United Kingdom</option><option>United States</option><option>Germany</option><option>Other international destination</option></select></div><button class="btn" onclick="toast('Subscription checkout is a demo only — no payment has been taken.');closeModal()">Continue (preview)</button>`;document.getElementById('modal').classList.add('show')}
function artDetail(name,desc,meta){document.getElementById('modal-content').innerHTML=`<div class="eyebrow">Artwork preview</div><h2>${name}</h2><p>${desc}</p><p style="font-size:12px;color:var(--copper);letter-spacing:.1em;text-transform:uppercase">${meta}</p><button class="btn outline" onclick="closeModal()">Back to gallery</button>`;document.getElementById('modal').classList.add('show')}
