/**
 * Page RDV – formulaire en 3 étapes, calendrier, créneaux
 */
(function ($) {
  'use strict';

  var currentStep = 1;
  var data = {
    type: '',
    pays: '',
    date: '',
    creneau: '',
    nom: '',
    email: '',
    telephone: '',
    message: ''
  };

  var SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'];

  var $panels = $('.rdv-panel');
  var $steps = $('.rdv-step');
  var $stepConns = $('.rdv-step-connector');
  var $btnPrev = $('.rdv-btn-prev');
  var $btnNext = $('.rdv-btn-next');
  var $btnSubmit = $('.rdv-btn-submit');
  var $typeCards = $('.rdv-type-card');
  var $selectPays = $('#rdvPays');
  var $calendarWrap = $('.rdv-calendar-wrap');
  var $dateSummary = $('.rdv-date-summary');
  var $recap = $('.rdv-recap');

  function goToStep(step) {
    currentStep = step;
    $panels.removeClass('is-active');
    $panels.filter('[data-step="' + step + '"]').addClass('is-active');

    $steps.removeClass('is-active is-done');
    $steps.each(function (i) {
      var n = i + 1;
      if (n < step) $(this).addClass('is-done');
      if (n === step) $(this).addClass('is-active');
    });

    $stepConns.removeClass('is-done');
    $stepConns.each(function (i) {
      if (i + 1 < step) $(this).addClass('is-done');
    });

    $btnPrev.attr('hidden', step === 1);
    $btnNext.attr('hidden', step === 3);
    $btnSubmit.attr('hidden', step !== 3);

    if (step === 3) {
      updateRecap();
    }
  }

  function selectType(value) {
    data.type = value;
    $typeCards.removeClass('is-selected').filter('[data-type="' + value + '"]').addClass('is-selected');
  }

  function buildSlots() {
    var html = '';
    SLOTS.forEach(function (s) {
      html += '<button type="button" class="rdv-slot" data-slot="' + s + '">' + s + '</button>';
    });
    $('.rdv-slots').html(html);
    $('.rdv-slots').on('click', '.rdv-slot', function () {
      $('.rdv-slot').removeClass('is-selected');
      $(this).addClass('is-selected');
      data.creneau = $(this).data('slot');
    });
  }

  function updateRecap() {
    var typeLabel = { etude: 'Études', travail: 'Travail', immigration: 'Immigration' }[data.type] || data.type;
    var paysLabel = $selectPays.find('option:selected').text() || data.pays;
    $recap.html(
      '<p><strong>Type :</strong> ' + typeLabel + '</p>' +
      '<p><strong>Pays :</strong> ' + paysLabel + '</p>' +
      '<p><strong>Date :</strong> ' + (data.date || '–') + '</p>' +
      '<p><strong>Creneau :</strong> ' + (data.creneau || '–') + '</p>'
    );
  }

  function initInlineCalendar() {
    var $input = $('#rdvDateInput');
    var $inline = $('#rdvDatepickerInline');
    if (!$.fn.datepicker) return;

    if ($inline.length) {
      $inline.datepicker({
        dateFormat: 'dd/mm/yy',
        firstDay: 1,
        minDate: 0,
        monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
        monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
        dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
        dayNamesShort: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'],
        dayNamesMin: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
        onSelect: function (dateText) {
          data.date = dateText;
          if ($input.length) $input.val(dateText);
          $dateSummary.html('Date choisie : <strong>' + dateText + '</strong>').show();
        }
      });
      $inline.find('.ui-datepicker').addClass('ui-datepicker-inline');
    } else if ($input.length) {
      $input.datepicker({
        dateFormat: 'dd/mm/yy',
        firstDay: 1,
        minDate: 0,
        monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
        monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
        dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
        dayNamesShort: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'],
        dayNamesMin: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
        beforeShow: function (input, inst) {
          setTimeout(function () {
            $('#ui-datepicker-div').addClass('rdv-datepicker-pro');
          }, 0);
        },
        onSelect: function (dateText) {
          data.date = dateText;
          $dateSummary.html('Date choisie : <strong>' + dateText + '</strong>').show();
        }
      });
    }
  }

  function init() {
    $typeCards.on('click', function () {
      selectType($(this).data('type'));
    });

    $selectPays.on('change', function () {
      data.pays = $(this).val();
    });

    $btnPrev.on('click', function () {
      if (currentStep > 1) goToStep(currentStep - 1);
    });

    $btnNext.on('click', function () {
      if (currentStep === 1) {
        if (!data.type) {
          alert('Veuillez choisir un type de consultation.');
          return;
        }
        goToStep(2);
        return;
      }
      if (currentStep === 2) {
        if (!data.date) {
          alert('Veuillez choisir une date.');
          return;
        }
        buildSlots();
        goToStep(3);
        return;
      }
    });

    $btnSubmit.on('click', function () {
      data.nom = $('#rdvNom').val();
      data.email = $('#rdvEmail').val();
      data.telephone = $('#rdvTel').val();
      data.message = $('#rdvMessage').val();

      if (!data.creneau) {
        alert('Veuillez choisir un créneau horaire.');
        return;
      }
      if (!data.nom || !data.email) {
        alert('Veuillez remplir au moins le nom et l\'email.');
        return;
      }

      $('#rdvTypeHidden').val(data.type);
      $('#rdvDateHidden').val(data.date);
      $('#rdvCreneauHidden').val(data.creneau);

      $(this).prop('disabled', true).text('Envoi en cours...');
      $('form.rdv-form').submit();
    });

    $('form.rdv-form').on('submit', function (e) {
      e.preventDefault();
      var $btn = $btnSubmit;
      $btn.text('Demande envoyée');
      $btn.prop('disabled', true);
      var $msg = $('<p class="mt20" style="color:#059669; font-weight:600;">Merci. Votre demande de rendez-vous a bien été enregistrée. Nous vous recontacterons rapidement.</p>');
      $('.rdv-actions').after($msg);
    });

    if ($.fn.datepicker) {
      initInlineCalendar();
    } else if ($calendarWrap.length) {
      var $alt = $('<input type="date" id="rdvDateFallback" class="form-control" style="max-width:280px; margin:0 auto; display:block;">');
      $calendarWrap.find('#rdvDatepickerInline').replaceWith($alt);
      $alt.on('change', function () {
        var d = $(this).val();
        if (d) {
          var parts = d.split('-');
          data.date = parts[2] + '/' + parts[1] + '/' + parts[0];
          $dateSummary.html('Date choisie : <strong>' + data.date + '</strong>').show();
        }
      });
    }

    buildSlots();
    goToStep(1);
  }

  $(function () {
    if ($('.rdv-wizard').length) {
      init();
    }
  });
})(jQuery);
