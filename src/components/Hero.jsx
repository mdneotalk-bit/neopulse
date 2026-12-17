import { Link } from 'react-router-dom'
import { CHANNEL } from '../data/videos'
import { POSTS, formatDate } from '../data/posts'
import { ArrowRight, YouTube, Clock } from './Icons'
import './Hero.css'

export default function Hero() {
  const feature = POSTS.find((post) => post.featured) || POSTS[0]
  const recent = POSTS.filter((post) => post.slug !== feature.slug).slice(0, 3)

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__stage">
          <div className="hero__copy">
            <div className="hero__brand">
              <span className="hero__wordmark">MD-Neo Talks</span>
              <span className="hero__brand-sub">Health education with Sunmbola Matthew Neo</span>
            </div>
            <h1 className="hero__title display">
              Your Body Speaks. <span className="hero__ink">Learn to Listen.</span>
            </h1>
            <p className="hero__lede">
              Clear, practical health education that helps you understand your body,
              recognise important warning signs, and make more informed decisions.
            </p>
            <div className="hero__actions">
              <a className="btn" href={CHANNEL.videosUrl} target="_blank" rel="noopener noreferrer">
                Explore the videos <ArrowRight size={17} />
              </a>
              <a className="btn btn--ghost" href="#articles">Read health articles</a>
            </div>
          </div>

          <div className="hero__portrait-wrap">
            <img className="hero__portrait" src="/about-portrait.jpg"
              alt="Sunmbola Matthew Neo, presenter of MD-Neo Talks" fetchPriority="high" />
            <span className="hero__portrait-caption">Health, explained with clarity.</span>
          </div>
        </div>

        <div className="hero__band">
          <Link to={`/article/${feature.slug}`} className="hero__feature">
            <div className="hero__feature-media">
              <img src={feature.thumbHq} alt="" className="hero__feature-img"
                onError={(event) => { event.currentTarget.src = feature.thumb }} />
            </div>
            <div className="hero__feature-body">
              <span className="tag">Featured health guide</span>
              <h2 className="hero__feature-title">{feature.title}</h2>
              <p className="hero__feature-excerpt">{feature.blurb}</p>
              <span className="hero__feature-meta">
                <span>{formatDate(feature.date)}</span>
                <span className="hero__feature-read"><Clock size={13} /> {feature.readTime} min read</span>
              </span>
            </div>
          </Link>
          <div className="hero__trend">
            <span className="hero__trend-label">Recently added</span>
            <div className="hero__trend-list">
              {recent.map((post) => (
                <Link to={`/article/${post.slug}`} className="hero__trend-item" key={post.slug}>
                  <span className="hero__trend-text">{post.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
