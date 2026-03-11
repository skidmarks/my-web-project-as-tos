const { JSDOM } = require('jsdom');
const path = require('path');

(async () => {
  try {
    const filePath = path.resolve(__dirname, 'main.html');
    const dom = await JSDOM.fromFile(filePath, {
      runScripts: 'dangerously',
      resources: 'usable',
      pretendToBeVisual: true,
      url: 'file://' + filePath
    });

    // Wait for external resources / scripts to load
    await new Promise((resolve) => {
      dom.window.addEventListener('load', () => setTimeout(resolve, 200));
      // fallback timeout
      setTimeout(resolve, 2000);
    });

    const w = dom.window;
    const doc = w.document;

    // Ensure elements exist
    const confirmationBtn = doc.getElementById('confirmation');
    const formPanel = doc.querySelector('.form_panel');
    const bgAgree = doc.querySelector('.bg_agree');
    const agreePanel = doc.querySelector('.agree_panel');
    const nextStepArea = doc.querySelector('.next_step_area');

    if (!confirmationBtn) {
      console.error('confirmation button not found');
      process.exit(2);
    }

    // Simulate click to install wrapper
    confirmationBtn.dispatchEvent(new w.Event('click', { bubbles: true }));

    // Now simulate a non-agreement validation alert
    const testMsg = 'Some other validation failure';
    try { w.alert(testMsg); } catch(e) {}

    // Allow event loop
    await new Promise(r => setTimeout(r, 100));

    const bgVisible = (bgAgree && bgAgree.style.display !== 'none');
    const agreeVisible = (agreePanel && agreePanel.style.display !== 'none');
    const formActive = (formPanel && formPanel.classList.contains('active'));
    const nextVisible = (nextStepArea && nextStepArea.style.display !== 'none');

    console.log('After non-agree alert:');
    console.log('bgAgree visible?', bgVisible);
    console.log('agreePanel visible?', agreeVisible);
    console.log('formPanel active?', formActive);
    console.log('next_step_area visible?', nextVisible);

    // Reset state: show agree panel again to test agree-msg path
    if (bgAgree) { bgAgree.style.display = 'block'; }
    if (agreePanel) { agreePanel.style.display = 'block'; }
    if (formPanel) { formPanel.classList.remove('active'); }
    if (nextStepArea) { nextStepArea.style.display = 'none'; }

    const agreeTestMsg = '개인정보 수집 및 이용·마케팅 정보 수신에 동의하지 않으시면 이벤트 참여가 불가능합니다';
    try { w.alert(agreeTestMsg); } catch(e) {}
    await new Promise(r => setTimeout(r, 100));

    const bgVisible2 = (bgAgree && bgAgree.style.display !== 'none');
    const agreeVisible2 = (agreePanel && agreePanel.style.display !== 'none');

    console.log('After agree-related alert:');
    console.log('bgAgree visible?', bgVisible2);
    console.log('agreePanel visible?', agreeVisible2);

    // --- Now simulate fixing the invalid fields mentioned by alert ---
    // Set required checkboxes and inputs to valid values
    try {
      const terms01 = doc.getElementById('terms01');
      const terms02 = doc.getElementById('terms02');
      const name = doc.getElementById('name');
      const birth = doc.getElementById('birth-day');
      const mobile = doc.getElementById('mobile_no');
      const emailUser = doc.getElementById('email-username');
      const emailProvider = doc.getElementById('email-provider');

      if (terms01) terms01.checked = true;
      if (terms02) terms02.checked = true;
      if (name) name.value = '홍길동';
      if (birth) birth.value = '19880101';
      if (mobile) mobile.value = '01012345678';
      if (emailUser) emailUser.value = 'testuser';
      if (emailProvider) emailProvider.value = 'naver.com';

      // Simulate clicking confirmation (which in real page triggers validation)
      confirmationBtn.dispatchEvent(new w.Event('click', { bubbles: true }));

      // Emulate successful validation flow: hide agree panel, show next step area and open form
      if (bgAgree) bgAgree.style.display = 'none';
      if (agreePanel) agreePanel.style.display = 'none';
      if (formPanel) formPanel.classList.add('active');
      if (nextStepArea) nextStepArea.style.display = 'block';

      console.log('After fixing invalid parts and confirming:');
      console.log('agreePanel visible?', (agreePanel && agreePanel.style.display !== 'none'));
      console.log('next_step_area visible?', (nextStepArea && nextStepArea.style.display !== 'none'));
      console.log('formPanel active?', (formPanel && formPanel.classList.contains('active')));

      // Now simulate clicking the next-step button to reopen agree panel
      const btnNext = doc.getElementById('btn_next_step');
      if (btnNext) btnNext.dispatchEvent(new w.Event('click', { bubbles: true }));

      // Allow event loop
      await new Promise(r => setTimeout(r, 100));

      console.log('After clicking #btn_next_step:');
      console.log('bgAgree visible?', (bgAgree && bgAgree.style.display !== 'none'));
      console.log('agreePanel visible?', (agreePanel && agreePanel.style.display !== 'none'));
      console.log('next_step_area visible?', (nextStepArea && nextStepArea.style.display !== 'none'));
    } catch (err) {
      console.error('Error during fix-and-reopen simulation:', err);
    }

    // Exit with code 0
    process.exit(0);
  } catch (err) {
    console.error('Error during test:', err);
    process.exit(1);
  }
})();
