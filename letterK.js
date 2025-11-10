$(document).ready(function () {
  var envelopes = $("#envelope1, #envelope2, #envelope3");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  btn_open.click(function () {
    envelopes.addClass("open").removeClass("close");
  });

  btn_reset.click(function () {
    envelopes.addClass("close").removeClass("open");
  });
});
