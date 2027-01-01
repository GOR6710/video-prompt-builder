/*
 * app.js — wires the static form to builder.js and the copy button.
 * No network requests, storage, analytics or third-party code.
 */
(function () {
  'use strict';

  var form = document.getElementById('prompt-form');
  if (!form || !window.PromptBuilder) {
    return;
  }

  var PromptBuilder = window.PromptBuilder;
  var output = document.getElementById('prompt-output');
  var copyButton = document.getElementById('copy-prompt');
  var copyStatus = document.getElementById('copy-status');
  var settingsBlock = document.getElementById('generation-settings');
  var settingsValue = document.getElementById('generation-settings-value');
  var formError = document.getElementById('form-error');
  var builderStatus = document.getElementById('builder-status');
  var examples = Array.isArray(window.PROMPT_BUILDER_EXAMPLES)
    ? window.PROMPT_BUILDER_EXAMPLES
    : [];
  var copyResetTimer = null;

  function readFields() {
    var values = {};
    PromptBuilder.FIELDS.forEach(function (field) {
      var element = document.getElementById(field.name);
      values[field.name] = element ? element.value : '';
    });
    return values;
  }

  function resetCopyButton() {
    if (copyResetTimer) {
      window.clearTimeout(copyResetTimer);
      copyResetTimer = null;
    }
    copyButton.textContent = 'Copy prompt';
  }

  function render(showErrors) {
    var result = PromptBuilder.buildPrompt(readFields());
    resetCopyButton();

    if (result.ok) {
      output.value = result.prompt;
      copyButton.disabled = result.prompt.length === 0;
      formError.textContent = '';
      if (result.settings) {
        settingsValue.textContent = result.settings;
        settingsBlock.hidden = false;
      } else {
        settingsValue.textContent = '';
        settingsBlock.hidden = true;
      }
    } else {
      output.value = '';
      copyButton.disabled = true;
      settingsValue.textContent = '';
      settingsBlock.hidden = true;
      formError.textContent = showErrors ? result.errors.join(' ') : '';
    }
  }

  function loadExample(example) {
    if (!example || !example.fields) {
      return;
    }
    PromptBuilder.FIELDS.forEach(function (field) {
      var element = document.getElementById(field.name);
      if (element) {
        element.value =
          example.fields[field.name] === undefined ||
          example.fields[field.name] === null
            ? ''
            : String(example.fields[field.name]);
      }
    });
    copyStatus.textContent = '';
    formError.textContent = '';
    render(true);
    builderStatus.textContent = 'Example loaded: ' + example.title + '.';
    var builder = document.getElementById('builder');
    if (builder) {
      var reduceMotion =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      builder.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
    if (!copyButton.disabled) {
      copyButton.focus();
    }
  }

  function fallbackCopy(text) {
    var helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.setAttribute('aria-hidden', 'true');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    var copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    document.body.removeChild(helper);
    return copied;
  }

  function copyPrompt() {
    var text = output.value;
    if (!text || copyButton.disabled) {
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          markCopied();
        },
        function () {
          if (fallbackCopy(text)) {
            markCopied();
          } else {
            markCopyFailed();
          }
        }
      );
      return;
    }

    if (fallbackCopy(text)) {
      markCopied();
    } else {
      markCopyFailed();
    }
  }

  function markCopied() {
    copyStatus.textContent = 'Copied to clipboard.';
    copyButton.textContent = 'Copied';
    if (copyResetTimer) {
      window.clearTimeout(copyResetTimer);
    }
    copyResetTimer = window.setTimeout(resetCopyButton, 1600);
  }

  function markCopyFailed() {
    copyStatus.textContent =
      'Clipboard access is blocked in this browser. Select the prompt text and copy it manually.';
  }

  form.addEventListener('input', function () {
    copyStatus.textContent = '';
    render(true);
  });

  form.addEventListener('change', function () {
    copyStatus.textContent = '';
    render(true);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
  });

  copyButton.addEventListener('click', copyPrompt);

  Array.prototype.forEach.call(
    document.querySelectorAll('.load-example'),
    function (button) {
      button.addEventListener('click', function () {
        var id = button.getAttribute('data-example-id');
        var example = examples.filter(function (item) {
          return item.id === id;
        })[0];
        loadExample(example);
      });
    }
  );

  // Start with the empty state; nothing is sent or stored.
  render(false);
})();
