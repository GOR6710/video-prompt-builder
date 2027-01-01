/*
 * builder.js — prompt construction for Candidate A.
 *
 * Works both as a browser global (window.PromptBuilder) and via CommonJS
 * require('./builder.js'). No network, storage, timers or randomness.
 *
 * Public API:
 *   PromptBuilder.FIELDS                   -> array of exactly 10 field definitions
 *   PromptBuilder.buildPrompt(fields)       -> { ok, prompt, settings, errors }
 *
 * The prompt text is assembled in the order recommended by the public
 * Seedance 2.6 prompt rules and the 2.5 prompt guide:
 * subject -> action -> scene -> style -> camera -> sound, with lighting and
 * reference notes inserted as documented visual/reference detail. The labels
 * ("Subject:", "Action:" ...) are this tool's own layout, not an official
 * template. Duration is a generation parameter and is returned separately in
 * `settings`; it is never duplicated inside `prompt`. Duration may be a whole
 * number from 4 to 30, or "auto"/"-1" (the documented auto value), or empty.
 * Empty omits the setting; auto/-1 is shown as "Duration: auto (-1)".
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PromptBuilder = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var FIELDS = [
    {
      name: 'subject',
      label: 'Subject',
      required: true,
      kind: 'text',
      maxLength: 240
    },
    {
      name: 'scene',
      label: 'Scene',
      required: false,
      kind: 'text',
      maxLength: 240
    },
    {
      name: 'action',
      label: 'Action',
      required: true,
      kind: 'textarea',
      maxLength: 400
    },
    {
      name: 'camera',
      label: 'Camera',
      required: false,
      kind: 'text',
      maxLength: 240
    },
    {
      name: 'lighting',
      label: 'Lighting',
      required: false,
      kind: 'text',
      maxLength: 240
    },
    {
      name: 'style',
      label: 'Style',
      required: false,
      kind: 'text',
      maxLength: 240
    },
    {
      name: 'duration',
      label: 'Duration (seconds)',
      required: false,
      kind: 'text',
      accepts: '4-30, auto, -1, or empty'
    },
    {
      name: 'audio',
      label: 'Audio',
      required: false,
      kind: 'textarea',
      maxLength: 1200
    },
    {
      name: 'reference',
      label: 'Reference assets',
      required: false,
      kind: 'textarea',
      maxLength: 800
    },
    {
      name: 'language',
      label: 'Dialogue language',
      required: false,
      kind: 'text',
      maxLength: 80
    }
  ];

  // Prompt labels in final prompt order. Each field appears at most once.
  var PROMPT_ORDER = [
    'subject',
    'action',
    'scene',
    'style',
    'camera',
    'lighting',
    'reference',
    'language',
    'audio'
  ];

  var LABELS = {
    subject: 'Subject',
    scene: 'Scene',
    action: 'Action',
    camera: 'Camera',
    lighting: 'Lighting',
    style: 'Style',
    audio: 'Audio',
    reference: 'Reference',
    language: 'Dialogue language'
  };

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function fieldValue(fields, name) {
    if (!fields || typeof fields !== 'object' || !hasOwn(fields, name)) {
      return '';
    }
    var value = fields[name];
    if (value === null || value === undefined) {
      return '';
    }
    return String(value);
  }

  // Keep user punctuation (including () <> {} 【】 and @Image 1), collapse
  // folding whitespace so one field occupies one prompt line.
  function normalize(value) {
    return String(value)
      .replace(/\r\n/g, '\n')
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseDuration(raw) {
    var value = normalize(raw).toLowerCase();
    if (value === '') {
      return { present: false, auto: false, value: null, label: '', error: null };
    }
    if (value === 'auto' || value === '-1') {
      return {
        present: true,
        auto: true,
        value: 'auto',
        label: 'Duration: auto (-1)',
        error: null
      };
    }
    var error = 'Duration must be 4-30 seconds, auto, -1, or empty.';
    if (!/^\d+$/.test(value)) {
      return { present: true, auto: false, value: null, label: '', error: error };
    }
    var seconds = parseInt(value, 10);
    if (seconds < 4 || seconds > 30) {
      return { present: true, auto: false, value: null, label: '', error: error };
    }
    return {
      present: true,
      auto: false,
      value: seconds,
      label: 'Duration: ' + seconds + 's',
      error: null
    };
  }

  function validate(fields) {
    var errors = [];
    var subject = normalize(fieldValue(fields, 'subject'));
    var action = normalize(fieldValue(fields, 'action'));

    if (!subject) {
      errors.push('Subject is required.');
    }
    if (!action) {
      errors.push('Action is required.');
    }

    var duration = parseDuration(fieldValue(fields, 'duration'));
    if (duration.error) {
      errors.push(duration.error);
    }

    FIELDS.forEach(function (field) {
      if (!field.maxLength) {
        return;
      }
      var value = normalize(fieldValue(fields, field.name));
      if (value.length > field.maxLength) {
        errors.push(
          field.label + ' must be ' + field.maxLength + ' characters or fewer.'
        );
      }
    });

    return errors;
  }

  function buildPrompt(fields) {
    try {
      fields = fields && typeof fields === 'object' ? fields : {};
      var errors = validate(fields);
      if (errors.length > 0) {
        return { ok: false, prompt: '', settings: '', errors: errors };
      }

      var lines = [];
      PROMPT_ORDER.forEach(function (name) {
        var value = normalize(fieldValue(fields, name));
        if (!value) {
          return;
        }
        lines.push(LABELS[name] + ': ' + value);
      });

      var duration = parseDuration(fieldValue(fields, 'duration'));
      var settings = duration.present ? duration.label : '';

      return {
        ok: true,
        prompt: lines.join('\n'),
        settings: settings,
        errors: []
      };
    } catch (error) {
      return {
        ok: false,
        prompt: '',
        settings: '',
        errors: ['Could not build the prompt: ' + String(error && error.message ? error.message : error)]
      };
    }
  }

  return {
    FIELDS: FIELDS,
    buildPrompt: buildPrompt,
    validate: validate
  };
});
