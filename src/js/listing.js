/* Claim dialog. Every [data-claim] link is a mailto fallback until the browser can show the dialog. */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('claim');
    const triggers = Array.from(document.querySelectorAll('[data-claim]'));
    if (!modal || !triggers.length || typeof modal.showModal !== 'function') return;

    let opener = null;
    window.showClaimForm = function(event) {
      if (event) event.preventDefault();
      opener = event && event.currentTarget ? event.currentTarget : document.activeElement;
      modal.showModal();
      modal.scrollTop = 0;
      const first = modal.querySelector('input:not([type="hidden"]):not([type="checkbox"])');
      if (first) first.focus();
    };
    window.hideClaimForm = function() {
      modal.close();
    };

    for (const trigger of triggers) {
      trigger.setAttribute('aria-controls', 'claim');
      trigger.addEventListener('click', window.showClaimForm);
    }
    modal.querySelector('.close').addEventListener('click', window.hideClaimForm);
    modal.addEventListener('close', function() {
      const target = opener && document.contains(opener) && opener.offsetParent !== null ? opener : triggers.find(t => t.offsetParent !== null);
      if (target) target.focus();
    });
    modal.addEventListener('click', function(event) {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientY < rect.top ||
          event.clientX > rect.right || event.clientY > rect.bottom) modal.close();
    });
    if (location.hash === '#claim') window.showClaimForm();
  });
})();

/* Copy the listing badge HTML embed from each owner-card instance. */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('[data-copy-badge]');
    if (!buttons.length) return;

    function fallbackCopy(textarea) {
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      try {
        return document.execCommand('copy');
      } catch (err) {
        return false;
      }
    }

    function markCopied(button) {
      button.textContent = 'Copied';
      window.setTimeout(function() {
        button.textContent = 'Copy HTML';
      }, 2000);
    }

    for (const button of buttons) {
      button.addEventListener('click', function() {
        const code = button.parentElement && button.parentElement.querySelector('.badge-code');
        if (!code) return;
        const text = code.value;

        function done(ok) {
          if (ok) markCopied(button);
        }

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(function() {
            done(true);
          }).catch(function() {
            done(fallbackCopy(code));
          });
          return;
        }
        done(fallbackCopy(code));
      });
    }
  });
})();
