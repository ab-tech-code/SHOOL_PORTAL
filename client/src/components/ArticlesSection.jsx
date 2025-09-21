import React from "react";
import "./ArticlesSection.css";
import img1 from '../assets/img/Ai_Research.png';
import img2 from '../assets/img/UniAbuja.png';
import img3 from '../assets/img/UniabujaGlobal.png';

const articles = [
  {
    id: 1,
    title: "AI Research in Education",
    image: img1,
    desc: "Exploring how AI is transforming higher education learning.",
  },
  {
    id: 2,
    title: "Green Campus Initiative",
    image: img2,
    desc: "Sustainability projects across our campus community.",
  },
  {
    id: 3,
    title: "Global Partnerships",
    image: img3,
    desc: "Collaborating with top universities worldwide.",
  },
];

const ArticlesSection = () => {
  return (
    <section className="articles">
      <h2>Latest Articles</h2>
      <div className="articles-container">
        {articles.map((article) => (
          <div key={article.id} className="article-card">
            <img src={article.image} alt={article.title} />
            <div className="article-info">
              <h3>{article.title}</h3>
              <p>{article.desc}</p>
              <a href="/articles">Read More →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArticlesSection;
