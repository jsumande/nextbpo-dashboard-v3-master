tinymce.init({ 
	selector: '.noteEditor',
	height : 200,
	statusbar: false,
	menubar: false,
	plugins: 'lists',
	// toolbar: 'bold italic underline',
	toolbar: false
});

tinymce.init({ 
	selector: '.taskEditor',
	height : 250,
	statusbar: false,
	menubar: false,
	plugins: [
		"advlist autolink lists link image charmap print preview anchor",
		"searchreplace visualblocks code fullscreen",
		"insertdatetime media table contextmenu paste"
	],
	file_picker_types: 'file image media',
	toolbar: "insertfile undo redo | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist | link image"
});

$(document).on('focusin', function(e) {
	if ($(e.target).closest(".mce-panel").length) {
	  e.stopImmediatePropagation();
	}
 });