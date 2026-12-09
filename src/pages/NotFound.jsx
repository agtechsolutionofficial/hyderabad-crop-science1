import Button from '../components/Button';
import useDocumentTitle from '../hooks/useDocumentTitle';
export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32">
      <span className="mb-6 block h-px w-16 bg-gold" />
      <h1 className="text-6xl text-emerald sm:text-8xl">Page not found</h1>
      <p className="mt-5 max-w-md text-lg text-charcoal/70">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex gap-4"><Button to="/" variant="emerald">Go to home</Button><Button to="/products" variant="outlineDark">Browse products</Button></div>
    </section>
  );
}
