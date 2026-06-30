// ── TAB SWITCHING ──
  function switchTab(name) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + name).classList.add('active');
    event.target.classList.add('active');
  }

  // ── DOC TYPE SELECTION ──
  function selectDoc(el, name) {
    document.querySelectorAll('.doc-type-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    document.getElementById('selectedDoc').value = name;
  }

  // ── PURPOSE TOGGLE ──
  function togglePurpose(id) {
    const el = document.getElementById(id);
    el.classList.toggle('checked', el.querySelector('input').checked);
  }

  // ── FORM RESET ──
  function resetForm() {
    ['lastName','firstName','middleName','dob','gender','civilStatus','citizenship',
     'address','yearsResident','mobile','email','validId','otherPurpose','copies',
     'releaseDate','remarks'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = id === 'citizenship' ? 'Filipino' : id === 'copies' ? '1' : '';
    });
    document.querySelectorAll('.purpose-item').forEach(p => {
      p.classList.remove('checked');
      p.querySelector('input').checked = false;
    });
    document.getElementById('citizenship').value = 'Filipino';
    selectDoc(document.querySelector('.doc-type-btn'), 'Barangay Clearance');
  }

  // ── FORM SUBMIT ──
  let reqCounter = 5;
  function submitRequest() {
    const required = { lastName:'Last Name', firstName:'First Name', dob:'Date of Birth',
                       gender:'Gender', civilStatus:'Civil Status', address:'Address',
                       yearsResident:'Years of Residency', mobile:'Mobile Number', validId:'Valid ID' };
    for (const [id, label] of Object.entries(required)) {
      if (!document.getElementById(id).value.trim()) {
        alert('⚠️  Please fill in: ' + label);
        document.getElementById(id).focus();
        return;
      }
    }

    const ref = 'MJN-2026-0' + String(reqCounter).padStart(2,'0');
    reqCounter++;
    document.getElementById('refNumber').textContent = ref;

    // Add to records table
    const doc  = document.getElementById('selectedDoc').value;
    const name = document.getElementById('lastName').value + ', ' + document.getElementById('firstName').value;
    const today = new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'});
    const row = `<tr>
      <td>${ref}</td>
      <td>${name}</td>
      <td>${doc}</td>
      <td>${today}</td>
      <td><span class="badge badge-pending">Pending</span></td>
    </tr>`;
    document.getElementById('recordsBody').insertAdjacentHTML('afterbegin', row);

    // Show modal
    document.getElementById('successModal').classList.add('open');
    // re-trigger stamp animation
    const stamp = document.getElementById('stampEmoji');
    stamp.style.animation = 'none';
    requestAnimationFrame(() => { stamp.style.animation = ''; });
  }

  function closeModal() {
    document.getElementById('successModal').classList.remove('open');
    resetForm();
  }

  // Close modal on overlay click
  document.getElementById('successModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  // ── TRACKER ──
  function trackRequest() {
    const val = document.getElementById('trackRef').value.trim();
    if (!val) { alert('Please enter a Reference Number.'); return; }
    document.getElementById('trackResult').style.display = 'block';
  }

  // ── SET MIN DATE for release ──
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('releaseDate').min = today;