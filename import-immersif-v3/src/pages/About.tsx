
import PageHeader from '../components/PageHeader'
import { logiciels, profil } from '../data/profil'

export default function About() {
  return (
    <>
      <PageHeader
        titre="À propos"
        intro="Mon parcours, mes centres d'intérêt et mon évolution au cours du BUT Génie Industriel et Maintenance."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">

        <section aria-labelledby="parcours">
          <h2 id="parcours" className="text-3xl font-semibold">
            Mon parcours
          </h2>

          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              Après un baccalauréat général obtenu en 2024, avec les spécialités
              Mathématiques et Physique-Chimie, j'ai choisi de poursuivre mes
              études dans le domaine technique.
            </p>

            <p>
              Au lycée, les matières scientifiques étaient celles qui me
              stimulaient le plus. Au moment de choisir mon orientation sur
              Parcoursup, plusieurs BUT s'offraient à moi, mais je n'avais pas
              encore d'idée précise du métier que je souhaitais exercer.
            </p>

            <p>
              Je me suis donc dirigé vers le BUT Génie Industriel et
              Maintenance, principalement pour son caractère pluridisciplinaire.
              Je souhaitais découvrir différents domaines techniques afin de
              mieux identifier ceux qui me correspondaient.
            </p>

            <p>
              Avec le recul, ce choix m'a permis de trouver une formation dans
              laquelle je me plais, aussi bien sur le plan scolaire que dans la
              vie étudiante. J'y ai découvert des domaines variés et commencé
              à mieux définir mes intérêts.
            </p>
          </div>

          <div className="carte mt-8 grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-nuit-500">Formation</p>
              <p className="mt-1 font-semibold">{profil.formation}</p>
            </div>
            <div>
              <p className="text-sm text-nuit-500">Établissement</p>
              <p className="mt-1 font-semibold">{profil.etablissement}</p>
            </div>
            <div>
              <p className="text-sm text-nuit-500">Parcours</p>
              <p className="mt-1 font-semibold">{profil.parcours}</p>
            </div>
            <div>
              <p className="text-sm text-nuit-500">Année d'études</p>
              <p className="mt-1 font-semibold">{profil.annee}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="interets">
          <h2 id="interets" className="text-3xl font-semibold">
            Ce qui me plaît dans le GIM
          </h2>

          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              Au fil de ma formation, j'ai développé un intérêt particulier
              pour l'automatisme et la programmation, qui font aujourd'hui
              partie de mes domaines préférés. J'apprécie également les
              mathématiques appliquées et l'électricité.
            </p>

            <p>
              Même si l'électricité représente parfois une difficulté pour
              moi, elle reste une matière qui me stimule et dans laquelle
              j'ai envie de progresser.
            </p>

            <p>
              J'aime surtout pouvoir mettre en pratique les notions étudiées
              en cours. Travailler sur des systèmes concrets, comprendre leur
              fonctionnement, réaliser des essais et observer le résultat de
              son travail sont des aspects de la formation qui me motivent
              particulièrement.
            </p>
          </div>
        </section>

        <section aria-labelledby="evolution">
          <h2 id="evolution" className="text-3xl font-semibold">
            Mon évolution
          </h2>

          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              Le BUT GIM m'a permis de gagner en autonomie et de développer
              de meilleures méthodes de travail. Aujourd'hui, je suis
              davantage capable de m'organiser et de travailler personnellement,
              alors que cela pouvait auparavant me sembler contraignant.
            </p>

            <p>
              Le travail en équipe est un autre aspect sur lequel je continue
              de progresser. J'ai notamment appris à prendre du recul sur ma
              façon de collaborer, car j'avais parfois du mal à déléguer ou à
              accorder suffisamment de place aux idées des autres, comme aux
              miennes.
            </p>

            <p>
              Les projets réalisés en groupe m'aident à mieux communiquer,
              à partager les responsabilités et à prendre en compte
              différents points de vue.
            </p>
          </div>
        </section>

        <section aria-labelledby="outils">
          <h2 id="outils" className="text-3xl font-semibold">
            Mes outils numériques
          </h2>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed">
            Au cours de ma formation, j'ai eu l'occasion d'utiliser différents
            logiciels pour travailler sur des projets techniques, réaliser
            des schémas, programmer ou traiter des données.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {logiciels.map((l) => (
              <li key={l.nom} className="carte p-4">
                <span className="font-semibold">{l.nom}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="avenir">
          <h2 id="avenir" className="text-3xl font-semibold">
            Et après le BUT ?
          </h2>

          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              Je n'ai pas encore de projet professionnel précisément défini.
              Je reste intéressé par la possibilité de poursuivre mes études
              après le BUT, notamment en école d'ingénieurs, afin d'approfondir
              mes connaissances et de découvrir de nouveaux domaines.
            </p>

            <p>
              Je m'interroge également sur l'évolution des métiers techniques,
              notamment avec le développement rapide de l'intelligence
              artificielle. Je ne sais pas encore quelle place ces technologies
              prendront dans mon futur métier, ni vers quelle spécialisation
              m'orienter.
            </p>

            <p>
              Je souhaite donc profiter de la suite de ma formation et de mes
              premières expériences professionnelles pour mieux définir mes
              objectifs. Je recherche actuellement un stage de dix semaines
              en maintenance industrielle, qui sera une première occasion de
              découvrir concrètement le monde professionnel.
            </p>
          </div>
        </section>

      </div>
    </>
  )
}
