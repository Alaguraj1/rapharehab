import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { notFound } from "next/navigation";
import Rehabilitation from "@/utils/Rehabilitation.utils";

export async function generateStaticParams() {
  return Rehabilitation.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }) {
  const service = Rehabilitation.find((item) => item.slug === params.slug);

  if (!service) return { title: "Rehabilitation", description: "Explore our rehabilitation services" };

  return {
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.shortDesc,
  };
}

export default function RehabilitationDetailsPage({ params }) {
  const service = Rehabilitation.find((item) => item.slug === params.slug);

  if (!service) return notFound();

  return (
    <Layout
      headerStyle={1}
      footerStyle={1}
      breadcrumbTitle={`${service.title}`}
      bannerImage={service.bannerImage}
    >
      <section className="service-details pt_90 pb_90">
        <div className="auto-container">
          <div className="row clearfix">

            {/* Sidebar */}
            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
              <div className="default-sidebar service-sidebar mr_15">

                {/* Categories */}
                <div className="sidebar-widget category-widget">
                  <div className="widget-title"><h3>Rehabilitation</h3></div>
                  <div className="widget-content">
                    <ul className="category-list clearfix">
                      {Rehabilitation.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/rehabilitation/${cat.slug}`}
                            className={cat.slug === service.slug ? "current" : ""}
                          >
                            {cat.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service Card */}
                <div className="service-block-one">
                  <div className="inner-box">
                    <div className="image-box">
                      <figure className="image">
                        <img src={service.mainImage} alt={service.title} />
                      </figure>
                    </div>
                    <div className="lower-content">
                      <div className="icon-box">
                        <img src={service.icon} alt={`${service.title} Icon`} />
                      </div>
                      <h3>{service.title}</h3>
                      <p>{service.shortDesc}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Content */}
            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
              <div className="service-details-content">
                <div
                  className="service-details-description"
                  dangerouslySetInnerHTML={{ __html: service.content }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
