import Button from '../components/Button';
import logo from '../assets/shai.png';
import canada from '../assets/canada.jpg';

const HomePage = () => { 

  return ( 

    <div className="flex w-full flex-col gap-6"> 

      <section className="bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"> 

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

          <div>

            <div className="mb-6">

              <img src={logo} alt="Shai" className="h-12 w-12" />

            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl">

              Shai Saint-Louis

            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-zinc-600">

              I am a certified hooper
            </p>

            <div className="mt-8 flex gap-3">

              <Button to="/about" variant="primary">

                Discover More

              </Button>

              <Button to="/articles">View Articles</Button>

            </div>

            <p className="mt-6 text-xs text-zinc-500">my whole life is consistent</p>

          </div>

          <div className="rounded-3xl border-2 border-zinc-300 bg-gradient-to-br from-zinc-50 to-zinc-100 p-8">

            <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-200 to-zinc-300 overflow-hidden">

              <img src={canada} alt="Canada" className="h-full w-full object-cover" />

            </div>

          </div> 

        </div> 

      </section> 

 

      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"> 

        <div className="mb-6"> 

          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500"> 

            Why Choose? 

          </p> 

          <h2 className="mt-2 text-3xl font-bold text-zinc-900">Industry-leading capabilities</h2> 

        </div> 

 

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"> 

          <div className="rounded-2xl border-2 border-zinc-300 bg-white p-6 hover:shadow-lg transition"> 

            <div className="text-3xl font-bold text-zinc-900">50+</div> 

            <p className="mt-3 text-sm font-semibold text-zinc-600 uppercase tracking-wide"> 

              Components 

            </p> 

            <p className="mt-2 text-xs text-zinc-500">Ready-to-use, fully customizable UI elements</p> 

          </div> 

          <div className="rounded-2xl border-2 border-zinc-300 bg-white p-6 hover:shadow-lg transition"> 

            <div className="text-3xl font-bold text-zinc-900">100%</div> 

            <p className="mt-3 text-sm font-semibold text-zinc-600 uppercase tracking-wide"> 

              Responsive 

            </p> 

            <p className="mt-2 text-xs text-zinc-500">Works seamlessly on all devices</p> 

          </div> 

          <div className="rounded-2xl border-2 border-zinc-300 bg-white p-6 hover:shadow-lg transition"> 

            <div className="text-3xl font-bold text-zinc-900">A11y</div> 

            <p className="mt-3 text-sm font-semibold text-zinc-600 uppercase tracking-wide"> 

              Accessible 

            </p> 

            <p className="mt-2 text-xs text-zinc-500">WCAG 2.1 AA compliant</p> 

          </div> 

          <div className="rounded-2xl border-2 border-zinc-300 bg-white p-6 hover:shadow-lg transition"> 

            <div className="text-3xl font-bold text-zinc-900">Free</div> 

            <p className="mt-3 text-sm font-semibold text-zinc-600 uppercase tracking-wide"> 

              Open Source 

            </p> 

            <p className="mt-2 text-xs text-zinc-500">MIT licensed and community-driven</p> 

          </div> 

        </div> 

      </section> 

    <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"> 

        <div className="mb-6"> 

          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500"> 

            Feature Cards 

          </p> 

          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">Simple wireframe cards</h2> 

        </div> 

 

        <div className="grid gap-4 md:grid-cols-3"> 

          {/* Feature Card One */} 

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4"> 

            <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200"> 

              <div className="h-12 w-12 rounded-full border-2 border-zinc-300 bg-zinc-100" /> 

            </div> 

            <h3 className="mt-4 text-lg font-semibold text-zinc-900">Feature Card One</h3> 

            <p className="mt-3 text-sm leading-6 text-zinc-600"> 

              A clean placeholder for title, short text, and action. 

            </p> 

            <Button className="mt-4" variant="primary">View More</Button> 

          </article> 

 

          {/* Feature Card Two */} 

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4"> 

            <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200"> 

              <div className="h-12 w-12 rounded-full border-2 border-zinc-300 bg-zinc-100" /> 

            </div> 

            <h3 className="mt-4 text-lg font-semibold text-zinc-900">Feature Card Two</h3> 

            <p className="mt-3 text-sm leading-6 text-zinc-600"> 

              Balanced spacing keeps the card layout easy to scan. 

            </p> 

            <Button className="mt-4" variant="primary">View More</Button> 

          </article> 

 

          {/* Feature Card Three */} 

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4"> 

            <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200"> 

              <div className="h-12 w-12 rounded-full border-2 border-zinc-300 bg-zinc-100" /> 

            </div> 

            <h3 className="mt-4 text-lg font-semibold text-zinc-900">Feature Card Three</h3> 

            <p className="mt-3 text-sm leading-6 text-zinc-600"> 

              Repeated blocks give the page a consistent wireframe rhythm. 

            </p> 

            <Button className="mt-4" variant="primary">View More</Button> 

          </article> 

        </div> 

      </section> 

    </div> 

  ); 

}; 

 

export default HomePage; 