import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Smartphone, 
  ShieldCheck, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Users, 
  DollarSign, 
  MessageCircle, 
  BarChart3,
  ChevronDown,
  Instagram,
  Facebook,
  Globe
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cn } from './lib/utils';

// --- Components ---

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }) => {
  const variants = {
    primary: 'bg-brand-primary text-white hover:bg-orange-600 shadow-lg shadow-orange-500/20',
    secondary: 'bg-brand-secondary text-white hover:bg-black',
    outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white'
  };

  return (
    <button 
      className={cn(
        'px-8 py-4 rounded-full font-bold transition-all duration-300 active:scale-95 flex items-center justify-center gap-2',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionTitle = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
  <div className="text-center mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "text-3xl md:text-5xl font-extrabold tracking-tight mb-4",
        light ? "text-white" : "text-brand-secondary"
      )}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          "text-lg md:text-xl max-w-2xl mx-auto",
          light ? "text-gray-300" : "text-gray-600"
        )}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={cn("p-8 rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50", className)}
  >
    {children}
  </motion.div>
);

// --- Sections ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
          <TrendingUp className="text-white w-6 h-6" />
        </div>
        <span className="font-extrabold text-xl tracking-tighter">DELIVERY<span className="text-brand-primary">PRO</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
        <a href="#problema" className="hover:text-brand-primary transition-colors">O Problema</a>
        <a href="#estrategia" className="hover:text-brand-primary transition-colors">Estratégia</a>
        <a href="#contato" className="hover:text-brand-primary transition-colors">Análise Grátis</a>
      </div>
      <Button variant="primary" className="px-6 py-2 text-sm md:text-base hidden sm:flex">
        Falar com Especialista
      </Button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-orange-50 to-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-brand-primary font-bold text-sm mb-6">
            <Smartphone className="w-4 h-4" />
            Estratégia focada em Delivery
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-brand-secondary leading-[1.1] mb-6">
            Seu restaurante não pode continuar <span className="text-brand-primary">refém</span> das plataformas.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
            Transforme seu cardápio próprio em um canal de vendas lucrativo. Atraia pedidos diretos, aumente sua margem e tenha controle total sobre seus clientes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="w-full sm:w-auto">
              Quero atrair pedidos no meu cardápio
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              Falar com especialista
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              "Tráfego Direto",
              "Mais Controle",
              "Menos Taxas",
              "Base Própria"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000" 
              alt="Delivery App" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-10 -right-10 z-20 glass-card p-6 rounded-3xl hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold">LUCRO POR PEDIDO</p>
                <p className="text-xl font-extrabold text-brand-secondary">+35%</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-10 -left-10 z-20 glass-card p-6 rounded-3xl hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Smartphone className="text-brand-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold">PEDIDOS DIRETOS</p>
                <p className="text-xl font-extrabold text-brand-secondary">EM TEMPO REAL</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Problem = () => (
  <section id="problema" className="py-24 bg-brand-secondary text-white">
    <div className="max-w-7xl mx-auto px-4">
      <SectionTitle 
        light
        title="Enquanto você vende pela plataforma, ela fortalece o negócio dela. Não o seu."
        subtitle="Depender 100% de aplicativos é um risco silencioso para a saúde financeira do seu restaurante."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: <DollarSign className="w-8 h-8 text-red-500" />,
            title: "Taxas Abusivas",
            desc: "Cada pedido reduz sua margem de lucro drasticamente. Você trabalha para pagar a plataforma."
          },
          {
            icon: <Users className="w-8 h-8 text-red-500" />,
            title: "Clientes 'Alugados'",
            desc: "O cliente é do app, não seu. Você não tem os dados para fazer ele voltar a comprar."
          },
          {
            icon: <AlertCircle className="w-8 h-8 text-red-500" />,
            title: "Falta de Controle",
            desc: "O app muda as regras, aumenta as taxas ou te esconde e seu faturamento despenca."
          },
          {
            icon: <TrendingUp className="w-8 h-8 text-red-500" />,
            title: "Guerra de Preços",
            desc: "Você é comparado apenas pelo preço e descontos, destruindo o valor da sua marca."
          }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <div className="mb-6">{item.icon}</div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Opportunity = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionTitle 
            title="Seu restaurante pode ter mais de um canal de vendas."
            subtitle="O cardápio próprio não substitui as plataformas, ele as complementa estrategicamente para te dar liberdade."
          />
          <div className="space-y-6">
            {[
              "Pedidos saindo direto do seu cardápio sem taxas de intermediação",
              "Controle total sobre suas campanhas e promoções",
              "Relacionamento direto com o cliente via WhatsApp",
              "Construção de uma base de dados que é sua para sempre",
              "Menor custo por venda no médio e longo prazo"
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-lg text-gray-700 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
          <Button className="mt-10">
            Quero essa liberdade
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000" 
              alt="Restaurant Success" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white p-8 rounded-3xl shadow-xl max-w-xs">
            <p className="text-sm font-bold opacity-80 mb-2 uppercase">Resultado Real</p>
            <p className="text-2xl font-extrabold leading-tight">Redução de até 25% nos custos operacionais com pedidos diretos.</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Strategy = () => (
  <section id="estrategia" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <SectionTitle 
        title="Como funciona a nossa estratégia"
        subtitle="Um processo claro e validado para tirar seu restaurante da dependência e colocar no caminho do crescimento."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Estruturação",
            desc: "Preparamos sua operação e cardápio digital para receber pedidos de alta performance."
          },
          {
            step: "02",
            title: "Campanhas",
            desc: "Criamos anúncios no Meta (Instagram/FB) e Google focados em quem quer comer agora."
          },
          {
            step: "03",
            title: "Tráfego Direto",
            desc: "Levamos o público qualificado direto para o seu canal de pedidos, sem distrações."
          },
          {
            step: "04",
            title: "Escala",
            desc: "Analisamos os dados, otimizamos o investimento e escalamos suas vendas próprias."
          }
        ].map((item, i) => (
          <div key={i} className="relative group">
            <Card className="h-full border-none hover:shadow-2xl transition-all">
              <span className="text-6xl font-black text-gray-100 group-hover:text-orange-50 transition-colors absolute top-4 right-4 leading-none">
                {item.step}
              </span>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 text-brand-secondary">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </Card>
          </div>
        ))}
      </div>
      
      <div className="mt-20 p-12 rounded-[3rem] bg-brand-secondary text-white overflow-hidden relative">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-6">Nossa estratégia inclui:</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {[
                "Meta Ads (Instagram/FB)",
                "Google Ads Local",
                "Remarketing Estratégico",
                "Recuperação de Clientes",
                "Automação WhatsApp",
                "Fortalecimento de Marca"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center lg:text-right">
            <p className="text-xl text-gray-400 mb-8 italic">"Quem depende de um único canal, cresce limitado. Quem constrói canais próprios, cresce com controle."</p>
            <Button variant="primary" className="inline-flex">
              Quero essa estratégia no meu delivery
            </Button>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      </div>
    </div>
  </section>
);

const Comparison = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <SectionTitle 
        title="A escolha é sua: Refém ou Dono do seu negócio?"
        subtitle="Compare os dois modelos e veja onde está a verdadeira oportunidade de lucro."
      />
      
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100">
          <h3 className="text-2xl font-bold mb-8 text-gray-400 flex items-center gap-3">
            <AlertCircle className="w-6 h-6" />
            Só Plataformas
          </h3>
          <ul className="space-y-6">
            {[
              "Taxas entre 12% a 30% por pedido",
              "Você não tem o contato do cliente",
              "O app decide quem te vê e quando",
              "Margem de lucro esmagada",
              "Competição direta por preço e cupom"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-gray-500">
                <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="p-10 rounded-[2.5rem] bg-orange-50 border-2 border-brand-primary relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white px-6 py-1 rounded-full text-sm font-bold">
            RECOMENDADO
          </div>
          <h3 className="text-2xl font-bold mb-8 text-brand-primary flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6" />
            Canal Próprio + Tráfego
          </h3>
          <ul className="space-y-6">
            {[
              "Zero taxas de intermediação",
              "Base de clientes 100% sua",
              "Você controla quem vê sua marca",
              "Margem de lucro preservada",
              "Fidelização e recompra estratégica"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-brand-secondary font-semibold">
                <div className="mt-1 w-5 h-5 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [open, setOpen] = React.useState<number | null>(0);
  
  const faqs = [
    {
      q: "Meu restaurante já vende bem no iFood, por que investir no próprio?",
      a: "O iFood é ótimo para aquisição, mas péssimo para retenção e margem. Ter um canal próprio garante que você não quebre se o app mudar as regras e permite que você lucre muito mais em cada pedido de clientes recorrentes."
    },
    {
      q: "Não sei se meu público compraria fora da plataforma.",
      a: "As pessoas compram onde é fácil e onde elas confiam. Com a estratégia certa de tráfego e um cardápio digital bem estruturado, o cliente prefere comprar direto se sentir que tem uma vantagem ou um atendimento melhor."
    },
    {
      q: "Tenho medo de investir em tráfego e não ter retorno.",
      a: "O tráfego pago para delivery é um dos mais previsíveis que existem, pois o público já está com intenção de compra. Nós trabalhamos com foco total em ROI (Retorno sobre Investimento)."
    },
    {
      q: "Meu cardápio digital ainda é simples, funciona?",
      a: "Sim! O importante é a jornada do cliente ser fluida. Nós ajudamos a ajustar os pontos críticos do seu cardápio para que ele converta as visitas em pedidos reais."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle title="Dúvidas Frequentes" />
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full p-6 text-left flex items-center justify-between font-bold text-lg text-brand-secondary"
              >
                {faq.q}
                <ChevronDown className={cn("w-5 h-5 transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data: any) => {
    console.log(data);
    alert("Solicitação enviada com sucesso! Entraremos em contato em breve.");
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-secondary mb-6">
              Seu restaurante precisa de mais controle sobre as vendas.
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Se hoje você depende demais das plataformas, já passou da hora de construir um canal próprio com estratégia, tráfego e escala.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <BarChart3 className="text-brand-primary" />
                </div>
                <div>
                  <p className="font-bold text-brand-secondary">Análise Estratégica</p>
                  <p className="text-gray-500">Entenda o potencial do seu delivery.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <ShieldCheck className="text-brand-primary" />
                </div>
                <div>
                  <p className="font-bold text-brand-secondary">Foco em Performance</p>
                  <p className="text-gray-500">Investimento inteligente com foco em pedidos.</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="p-10 border-2 border-gray-100">
            <h3 className="text-2xl font-bold mb-2">Solicite uma análise grátis</h3>
            <p className="text-gray-500 mb-8">Preencha os dados abaixo e nossa equipe entrará em contato.</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nome</label>
                  <input 
                    {...register('name', { required: true })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">WhatsApp</label>
                  <input 
                    {...register('whatsapp', { required: true })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nome do Restaurante</label>
                <input 
                  {...register('restaurant', { required: true })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                  placeholder="Ex: Pizzaria do João"
                />
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Cidade</label>
                  <input 
                    {...register('city', { required: true })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                    placeholder="Sua cidade"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Ticket Médio</label>
                  <select 
                    {...register('ticket')}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all bg-white"
                  >
                    <option>Até R$ 50</option>
                    <option>R$ 50 - R$ 100</option>
                    <option>Acima de R$ 100</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Qual o maior desafio hoje?</label>
                <textarea 
                  {...register('challenge')}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-orange-100 outline-none transition-all h-24 resize-none"
                  placeholder="Ex: Dependência do iFood, poucas vendas..."
                />
              </div>
              
              <Button type="submit" className="w-full py-5 text-lg">
                Quero vender mais no meu cardápio
              </Button>
              
              <p className="text-center text-xs text-gray-400 mt-4">
                Seus dados estão seguros conosco. Ao enviar, você concorda com nossa política de privacidade.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-brand-secondary text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl tracking-tighter">DELIVERY<span className="text-brand-primary">PRO</span></span>
          </div>
          <p className="text-gray-400 max-w-sm mb-8">
            Especialistas em escala e performance para delivery. Ajudamos restaurantes a construírem canais próprios de vendas lucrativos.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Links Rápidos</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#problema" className="hover:text-white transition-colors">O Problema</a></li>
            <li><a href="#estrategia" className="hover:text-white transition-colors">Estratégia</a></li>
            <li><a href="#contato" className="hover:text-white transition-colors">Análise Grátis</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Contato</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-brand-primary" />
              (11) 99999-9999
            </li>
            <li className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-brand-primary" />
              contato@deliverypro.com.br
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-sm">
          © 2026 Delivery Pro Performance. Todos os direitos reservados.
        </p>
        <p className="text-brand-primary font-bold text-sm italic">
          "Quem depende de um canal, cresce limitado. Quem constrói canais próprios, cresce com controle."
        </p>
      </div>
    </div>
  </footer>
);

const Benefits = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <SectionTitle 
        title="Benefícios Reais para o seu Delivery"
        subtitle="Mais do que anúncios, entregamos um novo canal de aquisição de clientes."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Menos Dependência", desc: "Reduza o peso das plataformas no seu faturamento mensal." },
          { title: "Mais Margem", desc: "Pague zero taxas de intermediação nos pedidos diretos." },
          { title: "Canal Próprio", desc: "Construa um ativo que valoriza o seu restaurante." },
          { title: "Recompra", desc: "Estimule o cliente a voltar com campanhas de remarketing." },
          { title: "Previsibilidade", desc: "Saiba exatamente quanto custa atrair cada novo pedido." },
          { title: "Inteligência", desc: "Use dados reais para tomar decisões de crescimento." },
          { title: "Escala", desc: "Aumente o investimento e veja os pedidos subirem com controle." },
          { title: "Marca Forte", desc: "Sua marca aparece em destaque para quem quer comprar." }
        ].map((item, i) => (
          <Card key={i} className="p-6 border-none bg-gray-50 hover:bg-orange-50 transition-colors">
            <h3 className="font-bold text-lg mb-2 text-brand-secondary">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const Authority = () => (
  <section className="py-24 bg-brand-secondary text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Não fazemos apenas "anúncios". Estruturamos crescimento.</h2>
          <div className="space-y-8">
            {[
              { title: "Visão de Performance", desc: "Analisamos cada centavo investido com foco em pedidos reais." },
              { title: "Especialistas em Delivery", desc: "Entendemos a dinâmica de horários, logística e ticket médio." },
              { title: "Integração Estratégica", desc: "Conectamos seu tráfego com os melhores cardápios digitais." }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/20 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="text-brand-primary w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-brand-primary/20 to-transparent rounded-full absolute -inset-10 blur-3xl"></div>
          <div className="relative glass-card bg-white/5 border-white/10 p-10 rounded-[3rem]">
            <p className="text-5xl font-black text-brand-primary mb-4">100%</p>
            <p className="text-2xl font-bold mb-6">Focado em resultados de ponta a ponta.</p>
            <p className="text-gray-400 leading-relaxed">
              Nosso trabalho envolve desde a análise do seu modelo de delivery até a recuperação de clientes antigos e fortalecimento da sua presença digital.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-white">
      <Navbar />
      <Hero />
      <Problem />
      <Opportunity />
      <Strategy />
      <Benefits />
      <Comparison />
      <Authority />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  );
}

