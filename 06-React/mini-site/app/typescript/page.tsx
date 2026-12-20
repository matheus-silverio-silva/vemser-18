import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import CodeBlock from "@/components/CodeBlock";
import Callout from "@/components/Callout";
import CompareTable from "@/components/CompareTable";
import Sources from "@/components/Sources";

export const metadata: Metadata = { title: "Transpilação TS → JS" };

// Saídas reais geradas com: tsc exemplo.ts --target es2022 --module esnext (TypeScript 5.9)
const exemploTs = `
type Aluno = {
  nome: string;
  nota: number;
};

enum Status {
  Aprovado = "APROVADO",
  Reprovado = "REPROVADO",
}

function avaliar(aluno: Aluno): Status {
  return aluno.nota >= 7 ? Status.Aprovado : Status.Reprovado;
}

const matheus: Aluno = { nome: "Matheus", nota: 9 };
console.log(\`\${matheus.nome}: \${avaliar(matheus)}\`);
`;

const exemploJs = `
var Status;
(function (Status) {
    Status["Aprovado"] = "APROVADO";
    Status["Reprovado"] = "REPROVADO";
})(Status || (Status = {}));
function avaliar(aluno) {
    return aluno.nota >= 7 ? Status.Aprovado : Status.Reprovado;
}
const matheus = { nome: "Matheus", nota: 9 };
console.log(\`\${matheus.nome}: \${avaliar(matheus)}\`);
`;

const erroTerminal = `
$ tsc erro.ts
erro.ts(2,35): error TS2322: Type 'string' is not assignable to type 'number'.

$ cat erro.js
const ana = { nome: "Ana", nota: "dez" };
`;

const jsxTsx = `
export function Ola({ nome }: { nome: string }) {
  return <h1 className="titulo">Olá, {nome}!</h1>;
}
`;

const jsxJs = `
import { jsxs as _jsxs } from "react/jsx-runtime";
export function Ola({ nome }) {
    return _jsxs("h1", { className: "titulo", children: ["Ol\\u00E1, ", nome, "!"] });
}
`;

const tsconfig = `
{
  "compilerOptions": {
    "target": "ES2017",        // até qual versão de JS "rebaixar" a sintaxe
    "strict": true,            // checagem de tipos rigorosa
    "noEmit": true,            // o tsc NÃO gera .js: só checa os tipos
    "module": "esnext",
    "moduleResolution": "bundler",
    "isolatedModules": true,   // cada arquivo pode ser transpilado sozinho (SWC/Oxc)
    "jsx": "react-jsx",        // JSX vira chamadas de react/jsx-runtime
    "paths": { "@/*": ["./*"] }
  }
}
`;

export default function TypeScriptPage() {
  return (
    <>
      <PageHeader
        etiqueta="Tópico 01"
        titulo="Transpilação do TS para o JS"
        descricao="Navegadores e o Node.js executam JavaScript. O TypeScript existe para o desenvolvedor: antes de rodar, o código precisa ser convertido, e os tipos simplesmente desaparecem."
      />

      <Section titulo="O que é transpilar">
        <p>
          <strong>Compilar</strong> costuma significar transformar código em uma linguagem de
          nível mais baixo (como C para código de máquina). <strong>Transpilar</strong> é
          converter código para outra linguagem de nível parecido: TypeScript → JavaScript.
        </p>
        <p>
          O TypeScript é um superconjunto do JavaScript: todo JS válido é TS válido, e o TS
          acrescenta tipos. A transpilação faz basicamente duas coisas:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>Apaga os tipos</strong> (<code>type</code>, <code>interface</code>,
            anotações como <code>: string</code>). Eles não existem em tempo de execução.
          </li>
          <li>
            <strong>Gera código</strong> para recursos que não existem no JS, como{" "}
            <code>enum</code>, e pode &quot;rebaixar&quot; sintaxe nova para versões antigas
            de acordo com o <code>target</code>.
          </li>
        </ul>
      </Section>

      <Section titulo="Exemplo real: entrada e saída">
        <p>
          O arquivo abaixo foi transpilado com o <code>tsc</code>. Repare que o{" "}
          <code>type Aluno</code> e as anotações sumiram, mas o <code>enum</code> virou uma
          função que monta um objeto, porque precisa existir quando o código roda.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="exemplo.ts" linguagem="ts" codigo={exemploTs} />
          <CodeBlock arquivo="exemplo.js (gerado)" linguagem="js" codigo={exemploJs} />
        </div>
      </Section>

      <Section titulo="Erro de tipo não impede o JavaScript">
        <p>
          A checagem de tipos e a geração do JS são tarefas separadas. Por padrão o{" "}
          <code>tsc</code> mostra o erro, mas gera o <code>.js</code> mesmo assim, já sem os
          tipos:
        </p>
        <CodeBlock arquivo="terminal" codigo={erroTerminal} />
        <Callout titulo="Por isso o TypeScript não protege em tempo de execução">
          Se um dado vindo de uma API chegar com o formato errado, nenhum tipo vai barrar.
          Para bloquear a geração quando houver erro, existe a opção{" "}
          <code>noEmitOnError</code>.
        </Callout>
      </Section>

      <Section titulo="JSX também é transpilado">
        <p>
          Em projetos React o arquivo é <code>.tsx</code>: além dos tipos, o JSX vira
          chamadas de função do <code>react/jsx-runtime</code>. É isso que permite escrever
          &quot;HTML&quot; dentro do JavaScript.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="Ola.tsx" linguagem="tsx" codigo={jsxTsx} />
          <CodeBlock arquivo="Ola.js (gerado)" linguagem="js" codigo={jsxJs} />
        </div>
      </Section>

      <Section titulo="Quem faz a transpilação">
        <p>
          O <code>tsc</code> faz as duas coisas (checa e gera), mas é lento para projetos
          grandes. Por isso as ferramentas modernas separam o trabalho: um transpilador
          rápido, escrito em Rust ou Go, só remove os tipos, e o <code>tsc</code> fica
          responsável apenas pela checagem (no editor ou com <code>tsc --noEmit</code>).
        </p>
        <CompareTable
          colunas={["Ferramenta", "Onde aparece", "Checa tipos?"]}
          linhas={[
            ["tsc (Microsoft)", "Compilador oficial; em Vite/Next roda só para checar", "Sim"],
            ["SWC (Rust)", "Compilador usado pelo Next.js", "Não"],
            ["Oxc (Rust)", "Vite 8, junto com o bundler Rolldown", "Não"],
            ["esbuild (Go)", "Vite até a versão 7", "Não"],
            ["Babel (JS)", "Projetos mais antigos (ex.: Create React App)", "Não"],
            ["Node.js", "node arquivo.ts: remove os tipos e executa", "Não"],
          ]}
        />
        <Callout titulo="Node.js rodando .ts direto">
          Desde o Node 22.18 / 23.6 o &quot;type stripping&quot; vem ligado por padrão, e ele
          foi marcado como estável nas versões 24.12 e 25.2. Ele só substitui os tipos por
          espaços em branco, por isso não aceita sintaxe que exige gerar código, como{" "}
          <code>enum</code>.
        </Callout>
      </Section>

      <Section titulo="O tsconfig.json deste projeto">
        <p>
          Em projetos Next.js e Vite o <code>tsconfig.json</code> vem com{" "}
          <code>&quot;noEmit&quot;: true</code>: quem gera o JavaScript é o bundler, e o
          TypeScript só confere os tipos. Os comentários abaixo foram adicionados para
          explicar cada opção.
        </p>
        <CodeBlock arquivo="tsconfig.json (resumido)" linguagem="jsonc" codigo={tsconfig} />
      </Section>

      <Sources
        fontes={[
          { titulo: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
          { titulo: "Node.js: Modules: TypeScript", url: "https://nodejs.org/api/typescript.html" },
          { titulo: "Vite 8: migração (Rolldown e Oxc no lugar de esbuild e Rollup)", url: "https://vite.dev/guide/migration" },
          { titulo: "Next.js: Next.js Compiler (SWC)", url: "https://nextjs.org/docs/architecture/nextjs-compiler" },
        ]}
      />
    </>
  );
}
