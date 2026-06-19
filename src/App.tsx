import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <main className="hero-page">
      <section className="hero">
        <div className="hero-content">
          <h1>한신대학교 AI/SW 대학전문가 특강</h1>
          <p>AI와 소프트웨어 전문가를 위한 특별한 교류와 통찰을 제공합니다.</p>
        </div>
        <img src={heroImg} alt="Hero illustration" className="hero-image" />
      </section>
    </main>
  )
}

export default App
