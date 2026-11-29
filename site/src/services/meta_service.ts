import { Injectable } from "@angular/core";
import { Meta, Title } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class MetaService {
    private readonly site_name : string = "Serp's Exceed Customs";
    private readonly default_description : string = "Albums for each of Serp's Exceed customs."

    constructor (
        private titleService: Title,
        private meta: Meta,
        private router: Router,
        private activatedRoute: ActivatedRoute
    ) { }

    updateMetaInfo(description : string, imageLink : string) : void {
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ name: 'og:description', content: description });
        this.meta.updateTag({ name: 'og:image', content: imageLink });
    }

    resetMetaInfo() : void {
        this.meta.updateTag({ name: 'description', content: this.default_description });
        this.meta.updateTag({ name: 'og:description', content: this.default_description });
        try {
            this.meta.removeTag("og:image");
        } catch { }
    }

    updateTitle(title? : string) : void {
        var newTitle : string = this.site_name;
        this.meta.updateTag({ name: 'og:site_name', content: this.site_name });
        if (title) {
            newTitle = title + " - " + this.site_name;
            this.meta.updateTag({ name: 'og:title', content: title });
        }
        this.titleService.setTitle(newTitle);
    }
}