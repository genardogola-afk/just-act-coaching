import { Instagram, Youtube, Mail, Phone } from "lucide-react";

export default function Footer() {
  const handleSocialClick = (platform: string) => {
    console.log(`${platform} link clicked`);
  };

  return (
    <footer className="bg-card border-t border-card-border py-12 px-4" data-testid="section-footer">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold">Just Act Coaching</h3>
            <p className="text-sm text-muted-foreground">
              Professional acting coaching to help you achieve your performance goals.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#personal" className="hover-elevate inline-block" data-testid="link-footer-personal">
                  Personal Coaching
                </a>
              </li>
              <li>
                <a href="#group" className="hover-elevate inline-block" data-testid="link-footer-group">
                  Group Coaching
                </a>
              </li>
              <li>
                <a href="#audition" className="hover-elevate inline-block" data-testid="link-footer-audition">
                  Audition Prep
                </a>
              </li>
              <li>
                <a href="#scene" className="hover-elevate inline-block" data-testid="link-footer-scene">
                  Scene Work
                </a>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@justactcoaching.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => handleSocialClick("Instagram")}
                className="hover-elevate p-2 rounded-full"
                data-testid="button-social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleSocialClick("YouTube")}
                className="hover-elevate p-2 rounded-full"
                data-testid="button-social-youtube"
              >
                <Youtube className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Just Act Coaching. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
