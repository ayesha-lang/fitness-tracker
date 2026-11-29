// Page ke upar picture + title. Picture badalni ho to assets/img/ mein wahi naam ki file replace karein.
export default function Banner({ image, title, subtitle, children }) {
  return (
    <section className="banner">
      <img src={image} alt="" />
      <div className="banner-text">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
