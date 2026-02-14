import { LitElement, type PropertyValues } from "lit";
import tailwindCss from '../index.css?inline'
const tailwindSheet = new CSSStyleSheet()
tailwindSheet.replaceSync(tailwindCss)

export default class Base extends LitElement{
    firstUpdated(_changedProperties: PropertyValues): void {
        this.shadowRoot!.adoptedStyleSheets = [tailwindSheet]
    }

}