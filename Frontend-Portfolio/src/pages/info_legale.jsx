import Loader from "../components/ui/loader"
import HeaderBack from "../components/layouts/headerback"

export default function InfoLegale() {
    return (
        <>
            <Loader />
            <title>NolhanDev - Informations légales</title>
            <div className="infolegalecontainer">
                <HeaderBack />
            
                <div className="container container-page--infolegale">
                    <div className="infolegale__content">
                        <div className="infolegale__section">
                            <h1 className="infolegale__title infolegale__title--main">Informations <span className="infolegale__title-accent">légales</span></h1>
                            <h3 className="infolegale__subtitle">Mis à jour le 30 décembre 2026</h3>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Éditeur</h2>
                            <p className="infolegale__text">Ce site est édité et publié par Nolhan Marteau.</p>
                            <p className="infolegale__text">Contact : <a href="mailto:contact@nolhandev.fr" className="infolegale__text-accent">contact@nolhandev.fr</a></p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Hébergeur</h2>
                            <p className="infolegale__text">Railway Corporation, 548 Market St Suite 68956, San Francisco, CA 94104, États-Unis.</p>
                            <p className="infolegale__text">Team@railway.com, +1 (415) 707-7675</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Contenu du site</h2>
                            <p className="infolegale__text">Les textes et images m'appartiennent, sauf mention contraire. Le code est sous licence MIT sur <a href="https://github.com/MNolhan/Nolhan-Portfolio" className="infolegale__text-accent">Github</a>.</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Données collectées</h2>
                            <ul className="infolegale__list">
                                <li className="infolegale__text">Compte : nom, prénom, email et mot de passe haché, pour vous connecter (exécution du service demandé).</li>
                                <li className="infolegale__text">Formulaire de contact : nom, email et message, pour vous répondre (intérêt légitime).</li>
                                <li className="infolegale__text">Adresse IP : pour limiter les abus et assurer la sécurité du site (intérêt légitime).</li>
                            </ul>
                            <p className="infolegale__text">Rien n'est vendu ni utilisé pour de la publicité.</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Durée de conservation</h2>
                            <p className="infolegale__text">Le compte est gardé jusqu'à sa suppression. Les messages arrivent dans ma boîte mail et y restent 1 an maximum ; Resend en garde une copie 30 jours. L'adresse IP est gardée 1 heure maximum pour limiter les abus, et 90 jours dans les journaux techniques de Railway.</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Qui y a accès</h2>
                            <p className="infolegale__text">Moi, Railway (hébergement) et Resend (envoi des emails). Google Fonts (polices) et GitHub (infos des projets) reçoivent aussi votre adresse IP quand la page se charge. Ces services sont américains : des données peuvent donc sortir de l'Union européenne.</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Cookies</h2>
                            <p className="infolegale__text">Un seul cookie, qui sert à rester connecté à votre compte. Il disparaît à la déconnexion ou au bout de 24 heures.</p>
                        </div>
                        <div className="infolegale__section">
                            <h2 className="infolegale__title">Vos droits</h2>
                            <p className="infolegale__text">Vous pouvez demander l'accès, la correction, l'effacement, la limitation ou la portabilité de vos données, ou vous opposer à leur utilisation, en écrivant à <a href="mailto:contact@nolhandev.fr" className="infolegale__text-accent">contact@nolhandev.fr</a>. Vous pouvez aussi supprimer votre compte depuis le menu du site. En cas de problème, vous pouvez saisir la <a href="https://www.cnil.fr/" className="infolegale__text-accent">CNIL</a>.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}