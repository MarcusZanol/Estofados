import Header from "../components/Header";
import Button from "../components/Button";

import HeroRectangleOne from "../assets/images/rectangleOne.png";
import HeroRectangleTwo from "../assets/images/rectangleTwo.png";

import ProfileImageOne from "../assets/avatars/neymar.jpg";
import ProfileImageTwo from "../assets/avatars/bruna.jpg";
import ProfileImageThree from "../assets/avatars/brunab.jpg";

import Star from "../assets/icons/star-filled.svg";
import StarOuter from "../assets/icons/star-outline.svg";
import Check from "../assets/icons/check.png";

import PersonApron from "../assets/personapron.svg";
import Sofa from "../assets/sofa.svg";
import Hose from "../assets/hose.svg";

import "../styles/utility.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";
import "../styles/contact.css";
import "../styles/footer.css";

export default function Home() {
    return (
        <main>
            <Header />

            {/* HERO */}
            <section id="hero">
                <span className="desktop-only">
                    <img src={HeroRectangleTwo} alt="Retângulo pequeno hero" />
                </span>
                <img src={HeroRectangleOne} alt="Retângulo grande hero" />

                <div className="container content">
                    <p className="desktop-only">Bem-vindo(a)</p>

                    <h1>
                        Seu estofado renovado, <br /> do jeito que você merece!
                    </h1>

                    <p>
                        Higienização, impermeabilização e revitalização de estofados.
                        Sua casa mais limpa, cheirosa e protegida todos os dias.
                    </p>

                    <div className="flex gap-1">
                        <span><Button text="Orçamento" /></span>
                        <span className="desktop-only"><Button text="Veja mais" secondary /></span>
                    </div>
                </div>
            </section>

            {/* SOLUÇÕES */}
            <section className="container" id="solution">
                <header>
                    <span>
                        <h2>Soluções</h2>
                        <span className="desktop-only">
                            <h2>Feitas para seu conforto</h2>
                        </span>
                    </span>

                    <p>
                        Somos especialistas em cuidar do que faz parte do seu lar. A <strong>CleanEstofados</strong> já ajudou centenas de clientes a recuperarem seus estofados — veja o que você ganha escolhendo nossos serviços.
                    </p>
                </header>

                <section className="even-columns">
                    <div className="card">
                        <span>
                            <img src={Sofa} alt="ícone" width={64} height={64} />
                        </span>
                        <div>
                            <h3>Higienização Completa</h3>
                            <p>
                                Remoção profunda de sujeira, ácaros, manchas e odores.<br />Seu estofado mais limpo, saudável e renovado.
                            </p>
                            <hr />
                        </div>
                    </div>
                    <div className="card">
                        <span>
                            <img src={Hose} alt="ícone" width={64} height={64} />
                        </span>
                        <div>
                            <h3>Impermeabilização Profissional</h3>
                            <p>
                                Proteção contra líquidos, sujeira e acidentes do dia a dia,
                                prolongando a vida útil do seu sofá, poltrona ou colchão.
                            </p>
                            <hr />
                        </div>
                    </div>
                    <div className="card">
                        <span>
                            <img src={PersonApron} alt="ícone" width={64} height={64} />
                        </span>
                        <div>
                            <h3>Equipe Especializada</h3>
                            <p>
                                Profissionais experientes, treinados e comprometidos em
                                entregar resultados impecáveis. Seu estofado em boas mãos.
                            </p>
                            <hr />
                        </div>
                    </div>
                </section>
            </section>

            {/* TESTEMUNHOS */}
            <section id="testimonials">
                <header>
                    <span>
                        <p className="desktop-only">A opinião de quem confia</p>
                        <h2>Seu conforto é nossa prioridade</h2>
                    </span>
                    <p>
                        Quem já contratou a <strong>CleanEstofados</strong> sabe:
                        cuidado, profissionalismo e resultado fazem parte da nossa rotina.
                        Veja o que nossos clientes dizem!
                    </p>
                </header>

                <section className="carousel">
                    <div className="carousel-content">
                        <div className="carousel-card">
                            <img src={ProfileImageOne} alt="Imagem perfil cliente" />
                            <span className="testimony">
                                <p>
                                    Meu sofá parecia novo! As manchas saíram completamente e o cheiro ficou maravilhoso.
                                    Serviço impecável!
                                </p>
                            </span>
                            <span className="rating" aria-label="4 de 5 estrelas">
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={StarOuter} />
                            </span>
                            <span className="names">
                                <p>Neymar Jr.</p>
                                <p>Jogador do Santos</p>
                            </span>
                        </div>

                        <div className="carousel-card">
                            <img src={ProfileImageTwo} alt="Imagem perfil cliente" />
                            <span className="testimony">
                                <p>
                                    Atendimento excelente! Meu colchão ficou limpo como nunca.
                                    A equipe foi pontual e muito profissional.
                                </p>
                            </span>
                            <span className="rating">
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={StarOuter} />
                            </span>
                            <span className="names">
                                <p>Bruna Marquezine</p>
                                <p>Ex do Neymar</p>
                            </span>
                        </div>
                    </div>

                    <div className="carousel-content">
                        <div className="carousel-card">
                            <img src={ProfileImageThree} alt="Imagem perfil cliente" />
                            <span className="testimony">
                                <p>
                                    A impermeabilização salvou meu sofá! Já derrubei café e água
                                    e não ficou nenhuma marca.
                                </p>
                            </span>
                            <span className="rating">
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={StarOuter} />
                            </span>
                            <span className="names">
                                <p>Bruna Biancardi</p>
                                <p>Atual do Neymar</p>
                            </span>
                        </div>

                        <div className="carousel-card">
                            <img src={ProfileImageThree} alt="Imagem perfil cliente" />
                            <span className="testimony">
                                <p>
                                    Meu estofado sempre acumulava pó, mas depois da higienização
                                    o ar da casa ficou até mais leve. Recomendo demais!
                                </p>
                            </span>
                            <span className="rating">
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={Star} />
                                <img src={StarOuter} />
                            </span>
                            <span className="names">
                                <p>Bruna Biancardi</p>
                                <p>Atual do Neymar</p>
                            </span>
                        </div>
                    </div>
                </section>
            </section>

            {/* PLANOS */}
            <section id="pricing" className="container">
                <header>
                    <p className="desktop-only">Planos e preços</p>
                    <h2>Nossos planos</h2>
                </header>

                <section className="even-columns gap-1.5">
                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Básico</h3>
                            <p>1 higienização gratuita para novos clientes.</p>
                        </span>

                        <h2>Grátis</h2>
                        <Button text="Agendar agora" secondary />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} />
                            <p>Atendimento rápido</p>
                        </span>

                        <ul className="features">
                            <li className="features">
                                <img src={Check} />
                                <p>Apenas 1 por CPF</p>
                            </li>
                        </ul>
                    </div>

                    <div className="pricing-card premium">
                        <span className="bonus">
                            <p>1º MÊS COM DESCONTO</p>
                        </span>

                        <span className="plan">
                            <h3>Premium</h3>
                            <p>Para quem quer seus estofados sempre limpos, protegidos e renovados com total praticidade.</p>
                        </span>

                        <span className="price">
                            <h2>R$ 159,90</h2>
                            <p>/mês</p>
                        </span>

                        <Button text="Assinar agora" />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} />
                            <p>4 higienizações/mês</p>
                        </span>

                        <span className="features">
                            <img src={Check} />
                            <p>Impermeabilização com desconto</p>
                        </span>

                        <span className="features">
                            <img src={Check} />
                            <p>Visita técnica inclusa</p>
                        </span>
                    </div>
                    <div className="pricing-card">
                        <span className="plan">
                            <h3>Semi-Premium</h3>
                            <p>Para quem quer seus estofados sempre limpos, protegidos e renovados com total praticidade.</p>
                        </span>

                        <h2>89,90</h2>
                        <Button text="Agendar agora" secondary />

                        <span className="hr" />

                        <span className="features">
                            <img src={Check} />
                            <p>2 higienizações/mês</p>
                        </span>

                        <span className="features">
                            <img src={Check} />
                            <p>Impermeabilização com desconto</p>
                        </span>

                        <span className="features">
                            <img src={Check} />
                            <p>Visita técnica inclusa</p>
                        </span>
                    </div>
                </section>
            </section>

            {/* CONTATO */}
            <section id="contact" className="container">
                <header className="contact-header">
                    <p className="eyebrow">Fale conosco</p>
                    <h2>Entre em contato</h2>
                    <p className="lead">
                        Tire sua dúvida ou solicite orçamento. Estamos prontos para ajudar e entregar o melhor para seu estofado!
                    </p>
                </header>

                <form
                    className="contact-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.currentTarget as HTMLFormElement;
                        const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                        const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

                        if (!email.trim() || !message.trim()) {
                            alert("Preencha o e-mail e a mensagem, por favor.");
                            return;
                        }

                        console.log({ email, message });
                        form.reset();
                        alert("Mensagem enviada! Em breve entraremos em contato.");
                    }}
                >
                    <input
                        className="input"
                        type="email"
                        name="email"
                        placeholder="Seu Email"
                        required
                    />

                    <textarea
                        className="textarea"
                        name="message"
                        rows={5}
                        placeholder="Como podemos ajudar?"
                        required
                    />

                    <button type="submit" className="btn-send">
                        Enviar
                    </button>
                </form>
            </section>

            {/* FOOTER */}
            <footer id="footer">
                <section className="footer-content container">
                    <div className="footer-brand">
                        <h3>CleanEstofados</h3>
                        <div className="social-links">
                            <a href="#"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#"><i className="fa-brands fa-facebook"></i></a>
                            <a href="#"><i className="fa-brands fa-youtube"></i></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Empresa</h4>
                        <ul>
                            <li><a href="#">Sobre nós</a></li>
                            <li><a href="#">Serviços</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Serviços</h4>
                        <ul>
                            <li><a href="#">Higienização</a></li>
                            <li><a href="#">Impermeabilização</a></li>
                            <li><a href="#">Restauração</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Recursos</h4>
                        <ul>
                            <li><a href="#">Agendar visita</a></li>
                            <li><a href="#">Atendimento</a></li>
                            <li><a href="#">Clientes</a></li>
                        </ul>
                    </div>
                </section>

                <section className="footer-bottom">
                    <p>
                        Feito com dedicação na aula de <strong>Programação Web</strong> 💙<br />
                        ©2025 CleanEstofados — Todos os direitos reservados.
                    </p>
                </section>
            </footer>
        </main>
    );
}
