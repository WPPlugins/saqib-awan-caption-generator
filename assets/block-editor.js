( function ( blocks, element, blockEditor, components, i18n ) {
	'use strict';

	var el = element.createElement;
	var __ = i18n.__;
	var InspectorControls = blockEditor.InspectorControls;
	var useBlockProps = blockEditor.useBlockProps;
	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var ToggleControl = components.ToggleControl;
	var Placeholder = components.Placeholder;

	var moods = [
		{ label: __( 'Happy', 'saqib-awan-caption-generator' ), value: 'happy' },
		{ label: __( 'Funny', 'saqib-awan-caption-generator' ), value: 'funny' },
		{ label: __( 'Selfie', 'saqib-awan-caption-generator' ), value: 'selfie' },
		{ label: __( 'Love', 'saqib-awan-caption-generator' ), value: 'love' },
		{ label: __( 'Birthday', 'saqib-awan-caption-generator' ), value: 'birthday' },
		{ label: __( 'Travel', 'saqib-awan-caption-generator' ), value: 'travel' },
		{ label: __( 'Motivational', 'saqib-awan-caption-generator' ), value: 'motivational' },
		{ label: __( 'Food', 'saqib-awan-caption-generator' ), value: 'food' }
	];

	blocks.registerBlockType( 'saqib-awan-caption-generator/caption-generator', {
		edit: function ( props ) {
			var mood = props.attributes.mood;
			var showCredit = props.attributes.showCredit;
			var showHashtags = props.attributes.showHashtags;
			var moodLabel = moods.filter( function ( m ) {
				return m.value === mood;
			} )[ 0 ];

			return el(
				'div',
				useBlockProps(),
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Caption generator settings', 'saqib-awan-caption-generator' ), initialOpen: true },
						el( SelectControl, {
							label: __( 'Starting mood', 'saqib-awan-caption-generator' ),
							value: mood,
							options: moods,
							onChange: function ( value ) {
								props.setAttributes( { mood: value } );
							}
						} ),
						el( ToggleControl, {
							label: __( 'Show hashtags', 'saqib-awan-caption-generator' ),
							help: __( 'Add five focused hashtags under each caption.', 'saqib-awan-caption-generator' ),
							checked: showHashtags,
							onChange: function ( value ) {
								props.setAttributes( { showHashtags: value } );
							}
						} ),
						el( ToggleControl, {
							label: __( 'Show credit link', 'saqib-awan-caption-generator' ),
							help: __( 'Off by default. Turn it on only if you want a small link to bestigcaptions.com under the generator.', 'saqib-awan-caption-generator' ),
							checked: showCredit,
							onChange: function ( value ) {
								props.setAttributes( { showCredit: value } );
							}
						} )
					)
				),
				el(
					Placeholder,
					{
						icon: 'format-quote',
						label: __( 'Saqib Awan Caption Generator', 'saqib-awan-caption-generator' ),
						instructions: __(
							'Visitors pick a mood, generate a caption with hashtags, and copy it in one tap. The live generator appears on the published page.',
							'saqib-awan-caption-generator'
						)
					},
					el(
						'p',
						null,
						__( 'Starting mood:', 'saqib-awan-caption-generator' ) + ' ' + ( moodLabel ? moodLabel.label : mood )
					)
				)
			);
		},
		save: function () {
			return null; // Server-side rendered.
		}
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
