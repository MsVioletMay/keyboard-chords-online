function ScreenWidthChecker():any {

	return (
		<div className="width-check-wrapper">
			<div className="width-check-popup">
				<div className="width-check-text-container">
					<h2 className="width-check-title">Hey There!</h2>

					<p className="width-check-text">Keyboard Chords Online requires a browser window with a width larger than 1340 pixels, in order to render a piano keyboard large enough to click and touch easily.</p>
					<p className="width-check-text width-check-text-optional">If you're viewing this on a computer, try re-sizing your browser window to be wider! The piano keyboard will appear once the window width is large enough.</p>
					<p className="width-check-text">You can find more information on this site <a href="https://violet" className="link-out">here</a> on my portfolio, alongside other writings and source code from some of my other work!</p>
					<p className="width-check-text">Made by <a className="link-out" href="https://violetmay.dev">Violet</a></p>
				</div>
			</div>
		</div>
	);

};

export default ScreenWidthChecker;