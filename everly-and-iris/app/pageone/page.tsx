import Footer from "../footer/page";
import Header from "../header/page";
import PageContents from "../pagecontents/pagecontents";

export default function PageOne() {
	const page = (
		<>
			<div>The Story</div>
			<div>Iris and Everly were cousins who loved one another very much.</div>
		</>
	);
	return (
		<>
			<Header />
			<PageContents pageContents={page} />

			<Footer />
		</>
	);
}
