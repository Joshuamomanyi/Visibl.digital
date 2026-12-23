(function () {
  var root = document.documentElement;
  var themeButton = document.getElementById('themeBtn');
  var soundButton = document.getElementById('sfxBtn');
  var audioContext;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeButton) {
      var isDark = theme === 'dark';
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.setAttribute(
        'aria-label',
        isDark ? 'Turn lights on (switch to light mode)' : 'Turn lights off (switch to dark mode)',
      );
    }
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0A1128' : '#F5F7FB');
  }

  function updateSoundButton() {
    root.setAttribute('data-sfx', soundOn ? 'on' : 'off');
    if (soundButton) {
      soundButton.setAttribute('aria-pressed', String(soundOn));
      soundButton.setAttribute('aria-label', soundOn ? 'Turn click sound off' : 'Turn click sound on');
    }
  }

  var soundOn = root.getAttribute('data-sfx') !== 'off';
  applyTheme(root.getAttribute('data-theme') || 'light');
  updateSoundButton();

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('visibl-theme', nextTheme);
      } catch (error) {
        // Keep the selected theme for this page view if storage is unavailable.
      }
    });
  }

  if (soundButton) {
    soundButton.addEventListener('click', function () {
      soundOn = !soundOn;
      updateSoundButton();
      try {
        localStorage.setItem('visibl-sfx', soundOn ? 'on' : 'off');
      } catch (error) {
        // Keep the selected sound setting for this page view if storage is unavailable.
      }
    });
  }

  function playPop(kind) {
    if (!soundOn || !window.AudioContext) return;
    audioContext = audioContext || new window.AudioContext();
    if (audioContext.state === 'suspended') void audioContext.resume();

    var profile =
      kind === 'select'
        ? [760, 320, 0.11, 0.14]
        : kind === 'success'
          ? [520, 880, 0.16, 0.18]
          : [620, 180, 0.09, 0.16];
    var now = audioContext.currentTime;
    var oscillator = audioContext.createOscillator();
    var gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(profile[0], now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, profile[1]), now + profile[2]);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(profile[3], now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + profile[2]);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + profile[2] + 0.02);
    oscillator.onended = function () {
      gain.disconnect();
      oscillator.disconnect();
    };
  }

  function prepareButtons() {
    document.querySelectorAll('button, a.button, a.phone-link, a.sticky-call').forEach(function (element) {
      if (element.matches('button.icon-btn')) return;
      element.classList.add('btn-animated');
      if (element.matches('a.button.secondary, a.phone-link, button.button.secondary')) {
        element.classList.add('btn-ghost');
      } else if (
        element.matches('a.button, a.sticky-call, button.button, button[type="submit"].button')
      ) {
        element.classList.add('btn-solid');
      }
    });
  }

  prepareButtons();
  var observer = new MutationObserver(prepareButtons);
  observer.observe(document.body, { childList: true, subtree: true });

  document.addEventListener(
    'click',
    function (event) {
      var target = event.target;
      if (!(target instanceof Element)) return;
      var control = target.closest('button, a, [role="button"], [data-sound]');
      if (!control || control.hasAttribute('disabled') || control.getAttribute('data-sound') === 'off') return;

      var sound = control.getAttribute('data-sound');
      playPop(sound === 'select' || sound === 'success' ? sound : 'click');

      var button = target.closest('.btn-animated');
      if (!button) return;
      window.setTimeout(function () {
        button.classList.remove('pulse');
        void button.offsetWidth;
        button.classList.add('pulse');
        window.setTimeout(function () {
          button.classList.remove('pulse');
        }, 800);
      }, 0);
    },
    true,
  );
})();
