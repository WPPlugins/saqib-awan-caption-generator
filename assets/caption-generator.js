( function () {
	'use strict';

	var data = window.saqibAwanCaptionGeneratorData || { captions: {}, strings: {} };
	var bank = data.captions || {};
	var hashtagBank = data.hashtags || {};
	var strings = data.strings || {};

	function pick( mood, avoid ) {
		var list = bank[ mood ] || [];
		if ( ! list.length ) {
			return '';
		}
		var next = list[ Math.floor( Math.random() * list.length ) ];
		if ( list.length > 1 ) {
			var guard = 0;
			while ( next === avoid && guard < 10 ) {
				next = list[ Math.floor( Math.random() * list.length ) ];
				guard++;
			}
		}
		return next;
	}

	function pickHashtags( mood ) {
		var pool = ( hashtagBank[ mood ] || [] ).slice();
		var picked = [];
		while ( pool.length && picked.length < 5 ) {
			var index = Math.floor( Math.random() * pool.length );
			picked.push( pool.splice( index, 1 )[ 0 ] );
		}
		return picked.join( ' ' );
	}

	function init( root ) {
		var mood = root.getAttribute( 'data-default-mood' ) || 'happy';
		var output = root.querySelector( '.saqib-awan-caption-generator__output' );
		var status = root.querySelector( '.saqib-awan-caption-generator__status' );
		var generateBtn = root.querySelector( '.saqib-awan-caption-generator__generate' );
		var copyBtn = root.querySelector( '.saqib-awan-caption-generator__copy' );
		var moodBtns = root.querySelectorAll( '.saqib-awan-caption-generator__mood' );
		var showHashtags = root.getAttribute( 'data-show-hashtags' ) !== 'false';
		var lastCaption = '';

		if ( ! output || ! generateBtn || ! copyBtn ) {
			return;
		}

		function show() {
			lastCaption = pick( mood, lastCaption );
			var tags = showHashtags ? pickHashtags( mood ) : '';
			output.textContent = tags ? lastCaption + '\n\n' + tags : lastCaption;
			status.textContent = '';
			status.classList.remove( 'is-success', 'is-error' );
		}

		moodBtns.forEach( function ( btn ) {
			btn.addEventListener( 'click', function () {
				mood = btn.getAttribute( 'data-mood' );
				moodBtns.forEach( function ( other ) {
					var active = other === btn;
					other.classList.toggle( 'is-active', active );
					other.setAttribute( 'aria-pressed', active ? 'true' : 'false' );
				} );
				show();
			} );
		} );

		generateBtn.addEventListener( 'click', show );

		copyBtn.addEventListener( 'click', function () {
			var text = output.textContent.trim();
			if ( ! text ) {
				return;
			}
			function done() {
				status.textContent = strings.copied || 'Copied';
				status.classList.remove( 'is-error' );
				status.classList.add( 'is-success' );
			}
			function selectOutput() {
				try {
					var range = document.createRange();
					range.selectNodeContents( output );
					var selection = window.getSelection();
					selection.removeAllRanges();
					selection.addRange( range );
				} catch ( e ) {}
			}
			function fail() {
				selectOutput();
				status.textContent = strings.copyFailed || 'Copy failed.';
				status.classList.remove( 'is-success' );
				status.classList.add( 'is-error' );
			}
			function legacyCopy() {
				var area = document.createElement( 'textarea' );
				area.value = text;
				area.setAttribute( 'readonly', '' );
				area.style.position = 'fixed';
				area.style.top = '0';
				area.style.left = '0';
				area.style.opacity = '0';
				document.body.appendChild( area );
				area.focus();
				area.select();
				area.setSelectionRange( 0, area.value.length );
				var copied = false;
				try {
					copied = document.execCommand( 'copy' );
				} catch ( e ) {
					copied = false;
				}
				document.body.removeChild( area );
				if ( copied ) {
					done();
				} else {
					fail();
				}
			}
			if ( navigator.clipboard && navigator.clipboard.writeText ) {
				navigator.clipboard.writeText( text ).then( done, legacyCopy );
			} else {
				legacyCopy();
			}
		} );

		show();
	}

	function boot() {
		document.querySelectorAll( '.saqib-awan-caption-generator' ).forEach( init );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', boot );
	} else {
		boot();
	}
} )();
