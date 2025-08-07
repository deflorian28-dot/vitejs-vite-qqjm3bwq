import { useState } from "react";

type NodeID = string;

type QuestionNode = {
  text: string;
  options: { [key: NodeID]: string };
};

type ResultNode = {
  text: string;
  description?: string;
  options?: undefined;
};

type DecisionTree = {
  [key: NodeID]: QuestionNode | ResultNode;
};

const decisionTree: DecisionTree = {
  start: {
    text: "Vorresti che il tuo personaggio lanciasse incantesimi, combattesse senza incantesimi o un mix delle due?",
    options: {
      "1": "Lancia incantesimi",
      "2": "Combatte senza incantesimi",
      "3": "Mix dei due",
    },
  },

  // Path 1 - Magic
  "1": {
    text: "Il tuo personaggio ha dedicato tutta la sua vita a questa magia o è qualcosa che gli viene più naturale?",
    options: {
      "4": "Tutta la vita",
      "5": "Gli viene naturale",
    },
  },
  "4": {
    text: "Il tuo personaggio si concentra di più sul suo credo o sui suoi studi?",
    options: {
      "6": "Credo",
      "7": "Studi",
    },
  },
  "6": {
    text: "Il suo credo è uno di fede e religione o uno di asservimento e di ricerca di potere?",
    options: {
      end1: "Fede e religione",
      end2: "Asservimento e potere",
    },
  },
  "7": {
    text: "Il tuo personaggio preferisce essere il più versatile possibile o concentrarsi sugli incantesimi più potenti?",
    options: {
      end3: "Versatile",
      end4: "Incantesimi potenti",
    },
  },
  "5": {
    text: "Il tuo personaggio preferisce conoscere una grande quantità di incantesimi tra cui scegliere ogni giorno o pochi incantesimi che può usare a piacimento?",
    options: {
      "25": "Grande quantità tra cui scegliere",
      "26": "Pochi ma illimitati",
    },
  },
  "25": {
    text: "Il tuo personaggio preferisce essere più versatile o più diretto e distruttivo?",
    options: {
      end5: "Versatile",
      end6: "Diretto e distruttivo",
    },
  },
  "26": {
    text: "Il tuo personaggio è più affine a creature di altri mondi o ai potenti draghi?",
    options: {
      end7: "Creature di altri mondi",
      end8: "Potenti draghi",
    },
  },

  // Path 2 - No Magic
  "2": {
    text: "Che tipo di armi utilizza il tuo personaggio? A lungo raggio, combattimento ravvicinato o preferisce non usare armi?",
    options: {
      "8": "Lungo raggio",
      "9": "Combattimento ravvicinato",
      "10": "Non usa armi",
    },
  },
  "8": {
    text: "Il tuo personaggio vorrebbe avere un compagno animale?",
    options: {
      end9: "Sì",
      "12": "No",
    },
  },
  "12": {
    text: "Al tuo personaggio piace avere tante opzioni diverse in combattimento o preferisce specializzarsi su una singola cosa?",
    options: {
      "30": "Tante opzioni",
      "29": "Specializzarsi",
    },
  },
  "30": {
    text: "Il tuo personaggio preferisce uno stile pesante e resistente, mobile e atletico o uno versatile?",
    options: {
      end10: "Pesante e resistente",
      end11: "Mobile e atletico",
      end12: "Versatile",
    },
  },
  "29": {
    text: "Il tuo personaggio usa tecniche e strategie o abilità e forza?",
    options: {
      "44": "Strategie",
      end15: "Abilità e forza",
    },
  },
  "44": {
    text: "Usa le sue capacità per battere l'avversario o per guidare il gruppo?",
    options: {
      end13: "Battere l'avversario",
      end14: "Guidare il gruppo",
    },
  },
  "9": {
    text: "Il tuo personaggio combatte in modo normale o con trucchi sporchi/brutali?",
    options: {
      "13": "Normale",
      "14": "Trucchi sporchi",
    },
  },
  "13": {
    text: "Tante opzioni o specializzazione?",
    options: {
      "30": "Tante opzioni",
      "29": "Specializzarsi",
    },
  },
  "14": {
    text: "Combattimento con forza bruta o sottile e preciso?",
    options: {
      end16: "Forza bruta",
      end17: "Sottile e preciso",
    },
  },
  "10": {
    text: "Usa arti marziali o mezzi ferali?",
    options: {
      end18: "Arti marziali",
      end19: "Mezzi ferali",
    },
  },

  // Path 3 - Mix
  "3": {
    text: "Il tuo personaggio combatte più con la magia o in altri modi?",
    options: {
      "17": "Magia",
      "18": "Altri modi",
    },
  },
  "17": {
    text: "Più vicino alla vita di città o alla natura?",
    options: {
      "19": "Città",
      "20": "Natura",
    },
  },
  "19": {
    text: "Fa un po’ tutto o ha interessi specifici?",
    options: {
      end20: "Un po’ tutto",
      "34": "Interessi specifici",
    },
  },
  "34": {
    text: "Gli piace più l’arte, la scienza o il combattimento?",
    options: {
      end21: "Arte",
      end22: "Scienza",
      "39": "Combattimento",
    },
  },
  "39": {
    text: "Combattimento diretto o con sotterfugi?",
    options: {
      end23: "Diretto",
      end24: "Sotterfugi",
    },
  },
  "20": {
    text: "Ha un legame più con gli elementi o con gli animali?",
    options: {
      end25: "Elementi",
      end26: "Animali",
    },
  },
  "18": {
    text: "Si concentra su credo, studi o poteri?",
    options: {
      end27: "Credo",
      end28: "Studi",
      end29: "Poteri",
    },
  },

  // Results
  end1: { text: "Chierico", description: "Incantatore divino legato a una divinità, guarisce e combatte il male o semina il terrore con i suoi poteri necromantici." },
  end2: { text: "Binder", description: "Invoca poteri da entità demoniache con cui stringe patti temporanei." },
  end3: { text: "Archivista", description: "Incantatore divino che apprende una grande varietà di magie tramite studio e disciplina." },
  end4: { text: "Mago", description: "Maestro degli incantesimi arcani ottenuti attraverso studio e disciplina." },
  end5: { text: "Psion", description: "Usa la forza della mente per manipolare la realtà intorno a sé." },
  end6: { text: "Stregone", description: "Incantatore che lancia potenti magie arcane con spontaneità." },
  end7: { text: "Warlock", description: "Incantatore che ottiene i suoi poteri soprannaturali da un patto con entità extraplanari." },
  end8: { text: "Dragonfire Adept", description: "Incantatore con poteri draconici, usa soffio draconico e magie legate ai draghi." },
  end9: { text: "Ranger", description: "Combattente esperto nella natura e nell'esplorazione, assieme al suo compagno animale." },
  end10: { text: "Crusader", description: "Guerriero pesante guidato da ideali, usa manovre e tattiche per resistere ai colpi e rispondere con forza." },
  end11: { text: "Swordsage", description: "Maestro delle arti marziali mistiche, agile e strategico." },
  end12: { text: "Warblade", description: "Guerriero disciplinato che usa le sue conoscenze delle armi per dominare in combattimento." },
  end13: { text: "Swashbuckler", description: "Duellante elegante e intelligente, abile nel combattimento acrobatico e preciso." },
  end14: { text: "Maresciallo", description: "Leader carismatico che guida il gruppo con tattiche e ispirazione." },
  end15: { text: "Guerriero", description: "Esperto di stili di combattimento e delle armi, ciascuno si specializza come vuole." },
  end16: { text: "Barbaro", description: "Combattente brutale che entra in furia per aumentare la propria forza." },
  end17: { text: "Ladro", description: "Abile in sotterfugi, trappole e attacchi precisi, sfrutta la sorpresa per sconfiggere i nemici." },
  end18: { text: "Monaco", description: "Maestro delle arti marziali, combatte a mani nude con velocità e disciplina." },
  end19: { text: "Totemist", description: "Usa l’essenza delle creature magiche per ottenere poteri mistici e trasformare il suo corpo." },
  end20: { text: "Factotum", description: "Versatile tuttofare, capace di usare abilità, incantesimi e trucchi." },
  end21: { text: "Bardo", description: "Incantatore e artista, supporta il gruppo con musica e magia." },
  end22: { text: "Artefice", description: "Esperto di oggetti magici e tecnologia arcana, crea e modifica strumenti, armi e armature." },
  end23: { text: "Mago combattente", description: "Unisce incantesimi spontanei e armi, abile sia nella magia che nel corpo a corpo." },
  end24: { text: "Beguiler", description: "Illusionista e manipolatore, specializzato in inganno e sotterfugi per colpire il suo avversario." },
  end25: { text: "Shugenja", description: "Incantatore divino naturale, legato agli elementi e al loro potere." },
  end26: { text: "Druido", description: "Protettore della natura, può trasformarsi in animali e lanciare incantesimi naturali." },
  end27: { text: "Paladino", description: "Guerriero sacro, incarna giustizia e bontà con i suoi poteri divini." },
  end28: { text: "Duskblade", description: "Combina incantesimi arcani e attacchi fisici in un’unica forma di combattimento." },
  end29: { text: "Guerriero psionico", description: "Usa la forza della sua mente per potenziare i propri attacchi fisici e dominare i suoi avversari." },
};

export default function App() {
  const [currentNode, setCurrentNode] = useState<NodeID>("start");
  const node = decisionTree[currentNode];

  const restart = () => setCurrentNode("start");

  if (!node) {
    return (
      <div style={{ padding: 20 }}>
        <p>Errore: nodo non trovato</p>
        <button onClick={restart}>Ricomincia</button>
      </div>
    );
  }

  if (!node.options) {
    return (
      <div
        style={{
          maxWidth: 600,
          margin: "40px auto",
          padding: 20,
          textAlign: "center",
          border: "1px solid #ccc",
          borderRadius: 8,
        }}
      >
        <h2 style={{ fontSize: 24, marginBottom: 10 }}>🎉 Risultato: {node.text}</h2>
        {"description" in node && (
          <p style={{ fontSize: 18, fontStyle: "italic", marginBottom: 20 }}>
            {node.description}
          </p>
        )}
        <button
          onClick={restart}
          style={{
            padding: "10px 20px",
            fontSize: 16,
            cursor: "pointer",
            borderRadius: 4,
            backgroundColor: "#003366",
            color: "#ffffff",
            border: "none",
          }}
        >
          Ricomincia
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 8,
      }}
    >
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>{node.text}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {Object.entries(node.options).map(([nextId, optionText]) => (
          <button
            key={nextId}
            onClick={() => setCurrentNode(nextId)}
            style={{
              padding: "10px",
              fontSize: 16,
              cursor: "pointer",
              borderRadius: 4,
              border: "1px solid #666",
              backgroundColor: "#003366",
              color: "#ffffff",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#0055aa")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#003366")
            }
          >
            {optionText}
          </button>
        ))}
      </div>
    </div>
  );
}
