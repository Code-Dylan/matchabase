import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-cream py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <h1 className="text-5xl font-bold text-matcha-dark mb-6">
              About Matchabase
            </h1>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-xl text-matcha leading-relaxed">
                The community-driven encyclopedia for matcha lovers worldwide.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Our Mission
              </h2>
              <p>
                Matchabase exists to help matcha enthusiasts discover, review, and compare 
                matcha products from around the world. We believe that the best matcha 
                recommendations come from real people with real experiences, not marketing materials.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                What We Do
              </h2>
              <p>
                We provide a platform where matcha lovers can:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Browse and discover matcha products from premium brands worldwide</li>
                <li>Read and write detailed reviews with flavor profiles and preparation tips</li>
                <li>Learn about different tea cultivars and their unique characteristics</li>
                <li>Compare matchas based on price, quality, and community ratings</li>
                <li>Contribute to a growing database of matcha knowledge</li>
              </ul>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Community First
              </h2>
              <p>
                Matchabase is built by the community, for the community. Every review, rating, 
                and matcha submission helps others make informed decisions about their matcha 
                purchases. We're passionate about transparency, quality, and helping people 
                find the perfect matcha for their needs.
              </p>

              <h2 className="text-3xl font-bold text-matcha-dark mt-12 mb-4">
                Get Involved
              </h2>
              <p>
                Whether you're a matcha beginner or a seasoned tea ceremony practitioner, 
                your voice matters. Share your experiences, contribute new matchas to our 
                database, and help us build the most comprehensive matcha resource on the web.
              </p>

              <div className="mt-12 p-6 bg-matcha-light rounded-xl">
                <p className="text-center text-matcha-dark font-semibold">
                  Have questions or feedback? <a href="/contact" className="text-matcha hover:underline">Contact us</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
