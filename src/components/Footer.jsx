export default function Footer() {
  const ano = new Date().getFullYear()
  return (
    <footer className="bg-[#4a3340] text-[#e7d3dd] text-center py-10 px-5 text-sm">
      <p className="font-bold text-[#ffb3c8] mb-3 max-w-2xl mx-auto">
        Pirataria é Crime. Proibida a comercialização e distribuição deste material fora desta
        página oficial.
      </p>
      <p className="opacity-70">© {ano} Kit Casinhas de Papel. Todos os direitos reservados.</p>
    </footer>
  )
}
