#!/usr/bin/env python3
"""Cruza o histórico estatístico Cebraspe (nível médio) com o edital e a prova de 2022.
Entrada: pasta com p1..p9.txt (pdftotext -layout das planilhas). Saída: JSON com contagens mapeadas aos tópicos do edital."""
import re, json, sys, os

PAST = sys.argv[1]
def ler(n):
    linhas = []
    for l in open(os.path.join(PAST, f'p{n}.txt'), encoding='utf-8'):
        m = re.match(r'^\s*(?:(\d+(?:\.\d+)*\.?\d*)\s+)?(\S.*?)\s+(\d+)\s+([\d.]+)%\s*$', l.rstrip())
        if m and not l.startswith('Hierarquia'):
            linhas.append({'cod': m.group(1) or '', 'nome': re.sub(r'\s+', ' ', m.group(2)).strip(), 'q': int(m.group(3)), 'pct': float(m.group(4))})
    return linhas

def por_nome(linhas, trecho, n=0):
    achou = [x for x in linhas if trecho.lower() in x['nome'].lower()]
    if len(achou) <= n: raise SystemExit(f'não achei: {trecho!r}')
    return achou[n]['q']

R = {}   # disciplina -> { tópico do edital: itens históricos }
OBS = {}

# ---------------- Língua Portuguesa (p8 = todos os cargos de nível médio; p9 idêntica na prática)
L8, L9 = ler(8), ler(9)
dif = [(a['nome'][:40], a['q'], b['q']) for a, b in zip(L8, L9) if a['q'] != b['q']]
OBS['portugues_p8_igual_p9'] = (len(L8) == len(L9) and not dif)
topo = {x['nome']: x['q'] for x in L8 if re.match(r'^\d\d$', x['cod'])}
def top(c): return next(x['q'] for x in L8 if x['cod'] == c)
acent = por_nome(L8, 'Acentuação')
R['portugues'] = {
    '1': top('14') + top('10') + top('16') + top('17') + top('18'),   # interpretação, coesão, reescrita, clareza, outras
    '2': top('15'),
    '3': top('01') - acent,
    '4': acent,
    '5': top('02') + top('11') + top('12') + top('13'),               # classes de palavras, "se", "como", "que"
    '6': por_nome(L8, 'Crase'),
    '7': top('05') + top('09') + top('03'),                          # sintaxe, vozes, colocação pronominal
    '8': top('06'),
    '9': top('08'),
    '10': por_nome(L8, 'Regência Nominal e Verbal'),
    '11': top('04'),
}
assert sum(R['portugues'].values()) == L8[0]['q'], (sum(R['portugues'].values()), L8[0]['q'])
R['portugues_redacao_oficial_12'] = ler(7)[0]['q']    # 458, planilha própria (Manual de Redação)


# ---------------- Português: histórico do cargo (planilha p10: só Técnico do Seguro Social, ~71 itens; provavelmente inclui a prova de 2022)
L10 = ler(10)
def c10(c): return next(x['q'] for x in L10 if x['cod'] == c and x['nome'] != '')
R['portugues_cargo'] = {'1': c10('10') + c10('08') + c10('12') + c10('13'), '2': c10('11'), '3': c10('01'), '4': 0, '5': c10('02') + c10('09'), '6': por_nome(L10, 'Crase'),
    '7': c10('04'), '8': c10('05'), '9': c10('07'), '10': por_nome(L10, 'Regência Nominal e Verbal'), '11': c10('03')}
assert sum(R['portugues_cargo'].values()) == L10[0]['q'], (sum(R['portugues_cargo'].values()), L10[0]['q'])
OBS['portugues_p8_igual_p9'] = (len(L8) == len(L9) and not dif)
OBS['portugues_cargo_itens'] = L10[0]['q']

# ---------------- Ética
L3 = ler(3); R['etica'] = {'1': L3[0]['q'], '_decreto_1171': L3[1]['q'], '_decreto_6029': L3[2]['q']}

# ---------------- Constitucional
L6 = ler(6)
R['constitucional'] = {'1': por_nome(L6, 'Dos Direitos e Garantias Fundamentais'), '2': por_nome(L6, 'Administração Pública (arts. 37 a 43')}
R['constitucional_det'] = {'art5': por_nome(L6, 'Deveres Individuais e Coletivos'), 'remedios': por_nome(L6, 'Remédios Constitucionais (art'),
    'sociais': por_nome(L6, 'Dos Direitos Sociais (arts'), 'nacionalidade': por_nome(L6, 'Da Nacionalidade (arts'), 'politicos': por_nome(L6, 'Direitos Políticos (arts'),
    'adm_gerais': por_nome(L6, 'Disposições Gerais (Administração'), 'servidores': por_nome(L6, 'Dos Servidores Públicos (arts')}

# ---------------- Administrativo (p5)
L5 = ler(5)
def q5(c, n=0): return [x for x in L5 if x['cod'] == c][n]['q']
# códigos repetem entre disciplinas dentro de p5; o 1º bloco "Direito Administrativo" começa após a linha de 2178
i0 = next(i for i, x in enumerate(L5) if x['q'] == 2178); i1 = next(i for i, x in enumerate(L5) if i > i0 and x['cod'] == '' and x['q'] <= 1)
DA = L5[i0:i1]
def da(c): return next(x['q'] for x in DA if x['cod'] == c)
R['administrativo'] = {'1': 0, '2': da('01') + da('02'), '3': da('05'), '4': da('09') + da('13.01') + da('13.02'), '5': da('04'), '6': da('03'),
    '7': da('07') + da('13.04'), '8': da('06') + da('08') + da('10') + da('13.03'), '9': da('11')}
R['administrativo_det'] = {'8112': da('09.06'), 'regime_disciplinar': da('09.06.11'), 'provimento': da('09.06.01'), 'adm_indireta': da('05.01.02'),
    'principios': da('02.02'), 'poder_policia': da('04.05'), 'desfazimento': da('03.06'), 'processo_9784_competencia': da('11.01.03')}

# ---------------- Informática (p2)
L2 = ler(2)
def i2(c): return next(x['q'] for x in L2 if x['cod'] == c)
R['informatica'] = {'1': i2('06.01') + i2('06.02') + i2('05'), '2': i2('01') + i2('02'), '3': i2('04'), '4': i2('03'), '5': i2('06.03') + i2('06.04'), '6': i2('07')}
assert sum(R['informatica'].values()) == 296, sum(R['informatica'].values())

# ---------------- Matemática / Raciocínio (p4)
L4 = ler(4)
def q4(c, n=0): return [x for x in L4 if x['cod'] == c][n]['q']
rl0 = next(i for i, x in enumerate(L4) if x['nome'].startswith('Raciocínio Lógico'))
RL = L4[rl0:]
def rl(c): return next(x['q'] for x in RL if x['cod'] == c)
R['raciocinio'] = {'1': rl('01.01') + rl('01.02') + rl('01.03') + rl('01.04') + rl('01.05') + rl('01.07') + rl('01.08'), '2': rl('01.06'), '3': L4[1]['q'], '4': L4[3]['q']}
R['raciocinio_det'] = {'tabela_verdade': rl('01.03'), 'equivalencias': rl('01.07'), 'argumentacao': rl('01.08'), 'operadores': rl('01.02')}

# ---------------- Específicos (p1)
L1 = ler(1)
def e(trecho, n=0): return por_nome(L1, trecho, n)
beneficios = e('Dos Benefícios', 1) if False else None
esp = {}
esp['1.1'] = e('Origem e Evolução Legislativa')
esp['1.3'] = e('Aspectos Gerais da Seguridade Social')
esp['2.2.1'] = e('Regime Jurídico das Normas Previdenciárias')
esp['3.1'] = e('Tópicos Mesclados sobre Segurados')
esp['3.2'] = e('Das Inscrições') + e('Do Reconhecimento da Filiação')
esp['3.3'] = e('Empregado (RGPS)') + e('Empregado Doméstico (RGPS)') + e('Contribuinte Individual (RGPS)') + e('Trabalhador Avulso (RGPS)') + e('Segurado Especial (RGPS)')
esp['3.4'] = e('Segurado Facultativo (RGPS)')
esp['4'] = e('Conceito de Empresa e Empregador Doméstico')
esp['5.1'] = e('Financiamento da Seguridade Social (Aspectos') + e('Receitas de Outras Fontes')
esp['5.2'] = e('Receitas das Contribuições Sociais')
esp['5.3'] = e('Do Salário-de-Contribuição')
esp['5.4'] = e('Da Arrecadação e Recolhimento') + e('Da Prova de Inexistência de Débito') + e('IN RFB nº 2.110')
esp['6'] = e('Disposições Diversas e Transitórias')
esp['7'] = next(x['q'] for x in L1 if x['nome'] == 'Direito Penal')
esp['8'] = e('Recursos das Decisões Administrativas')
esp['10'] = e('Da Manutenção e da Perda da Qualidade')
esp['11'] = e('Da Habilitação e Reabilitação')
esp['12.1'] = e('Lei nº 7.070'); esp['12.2'] = e('Lei nº 7.986'); esp['12.3'] = e('Lei nº 8.059'); esp['12.4'] = e('Lei nº 9.422')
esp['12.5'] = e('Lei nº 9.425'); esp['12.6'] = e('Lei nº 10.559'); esp['12.7'] = e('Lei nº 11.520'); esp['12.8'] = e('Lei nº 13.985')
esp['13'] = e('Lei nº 10.779') + e('Decreto nº 8.424')
esp['14.1'] = e('Dos Benefícios (arts. 20 a 22')
esp['14.3'] = e('Das Definições e dos Objetivos') + e('Dos Princípios e das Diretrizes') + e('Da Organização e da Gestão') + e('Dos Serviços, Programas') + e('Das Disposições Gerais e Transitórias (arts. 31') + e('Outros Normativos sobre Assistência Social')
esp['14.5'] = e('Decreto nº 6.214/2007')
esp['15.2'] = e('Da Contagem Recíproca') + e('Regime Próprio de Previdência Social na Constituição')
esp['17'] = e('Das Aposentadorias por Tempo de Contribuição e por Idade do Segurado com Deficiência')
esp['21'] = e('IN PRES/INSS nº 128/2022')
# "Plano de Benefícios" (9): prestações em geral menos o que foi destacado em 17 + dependentes
esp['9'] = e('Das Espécies de Prestações') + e('Carência') + e('Do Cálculo do Valor do Benefício') + (e('Dos Benefícios', 0) if False else 0)
benef_279 = next(x['q'] for x in L1 if x['nome'] == 'Dos Benefícios' and x['q'] == 279)
esp['9'] += benef_279 - esp['17'] + e('Dos Dependentes')
fora = {'Ações Previdenciárias': e('Ações Previdenciárias'), 'Conselhos Setoriais': e('Conselhos Setoriais'), 'Previdência Complementar': next(x['q'] for x in L1 if x['nome'] == 'Regime de Previdência Complementar'),
        'Sem Classificação': e('Sem Classificação'), 'Atualidades e Conhecimentos Gerais': L1[0]['q']}
R['especificos'] = esp
OBS['especificos_total_planilha'] = L1[0]['q'] + next(x['q'] for x in L1 if x['nome'] == 'Direito Previdenciário') + next(x['q'] for x in L1 if x['nome'] == 'Direito Penal')
OBS['especificos_mapeado'] = sum(esp.values()); OBS['especificos_fora_do_mapa'] = fora
OBS['especificos_confere'] = sum(esp.values()) + sum(fora.values()) - fora['Atualidades e Conhecimentos Gerais'] + fora['Atualidades e Conhecimentos Gerais'] == OBS['especificos_total_planilha']


# ---------------- Detalhes por tópico (para o relatório e o plano)
DET = {}
DET['especificos_9_beneficios'] = {
 'Aposentadoria programada (normal e do professor)': e('Da Aposentadoria Programada'), 'Aposentadoria especial': e('Da Aposentadoria Especial'),
 'Aposentadoria por incapacidade permanente': e('Da Aposentadoria Por Incapacidade Permanente'), 'Aposentadoria por idade do trabalhador rural': e('Da Aposentadoria por Idade do Trabalhador Rural'),
 'Auxílio por incapacidade temporária (auxílio-doença)': e('Do Auxílio-Doença'), 'Auxílio-acidente': e('Do Auxílio-Acidente'), 'Pensão por morte': e('Da Pensão por Morte'),
 'Auxílio-reclusão': e('Do Auxílio-Reclusão'), 'Salário-família': e('Do Salário-Família'), 'Salário-maternidade': e('Do Salário-Maternidade'), 'Abono anual': e('Do Abono Anual'),
 'Acidente de trabalho': e('Acidente de Trabalho'), 'Seguro-desemprego, FAT e abono salarial': e('Seguro Desemprego, FAT e Abono Salarial'),
 'Carência': e('Carência'), 'Cálculo do valor do benefício': e('Do Cálculo do Valor do Benefício'), 'Dependentes': e('Dos Dependentes'), 'Tópicos mesclados sobre benefícios': e('Tópicos Mesclados sobre Benefícios'), 'Espécies de prestações': e('Das Espécies de Prestações')}
DET['portugues'] = {'Interpretação de textos (compreensão)': top('14'), 'Reescrita de frases e substituição de trechos': top('16'), 'Coerência e coesão': top('10'), 'Pontuação': top('06'), 'Crase': por_nome(L8, 'Crase'),
 'Clareza e correção': top('17'), 'Tipologia e gênero textual': top('15'), 'Concordância': top('08'), 'Verbos': por_nome(L8, 'Verbo'), 'Conjunção': por_nome(L8, 'Conjunção'), 'Significação de vocábulos e expressões': por_nome(L8, 'Significação de Vocábulo'),
 'Sintaxe: funções sintáticas': por_nome(L8, 'Funções Sintáticas'), 'Regência (casos gerais)': por_nome(L8, 'Regência Nominal e Verbal')}
DET['informatica'] = {'Windows': i2('03.02'), 'Word': i2('04.01'), 'Excel': i2('04.02'), 'PowerPoint': i2('04.03'), 'Navegadores': i2('06.03'), 'Correio eletrônico': i2('06.04'), 'Ameaças (vírus, worms etc.)': i2('07.02'), 'Recursos de segurança': i2('07.03'), 'Backup': i2('07.05'), 'Redes e protocolos': i2('05'), 'Hardware': i2('02')}
DET['raciocinio'] = {'Tabela-verdade': rl('01.03'), 'Equivalências lógicas': rl('01.07'), 'Argumentação (argumentos e diagramas)': rl('01.08'), 'Operadores lógicos': rl('01.02'), 'Proposições': rl('01.01'), 'Tautologia, contradição e contingência': rl('01.06'), 'Porcentagem': L4[3]['q'], 'Conjuntos': L4[1]['q']}
DET['constitucional'] = R['constitucional_det']
DET['administrativo'] = R['administrativo_det']
DET['etica'] = {'Decreto 1.171/1994 (Código de Ética)': L3[1]['q'], 'Decreto 6.029/2007 (Sistema de Gestão da Ética)': L3[2]['q']}
R['detalhes'] = DET

# ---------------- Prova de 2022 (contagem de itens por tópico do edital; classificação manual)
P22 = {
 'portugues': {'1': 5, '2': 1, '3': 1, '5': 4, '8': 1, '9': 1, '11': 1},
 'etica': {'1': 6},
 'constitucional': {'1': 6, '2': 4},
 'administrativo': {'1': 1, '2': 1, '3': 1, '4': 1, '5': 1, '6': 1, '7': 1, '8': 2, '9': 1},
 'informatica': {'1': 1, '3': 1, '4': 1, '5': 1, '6': 1},
 'raciocinio': {'1': 2, '2': 1, '3': 1, '4': 1},
 'especificos': {'1.3': 7, '2.2.1': 2, '3.1': 2, '3.2': 1, '3.3': 1, '3.4': 2, '4': 3, '5.2': 4, '5.3': 5, '5.4': 3, '6': 1, '7': 2, '8': 1, '9': 3, '10': 1, '11': 2,
                 '12.1': 1, '12.2': 1, '12.3': 1, '12.6': 1, '12.8': 1, '13': 5, '14.1': 3, '14.2': 1, '14.3': 2, '15.2': 1, '15.3': 3, '16': 2, '17': 5, '21': 3},
}
for d, m in P22.items(): pass
json.dump({'historico': R, 'prova2022': P22, 'obs': OBS}, open(os.path.join(PAST, 'mapeado.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(OBS, ensure_ascii=False, indent=1))
for d in ['portugues', 'etica', 'constitucional', 'administrativo', 'informatica', 'raciocinio', 'especificos']:
    print(d, sum(v for v in R[d].values()), R[d])
