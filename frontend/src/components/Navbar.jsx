import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, LogOut, Sparkles, ChevronDown, History } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { user, openLoginModal, openRegisterModal, logout, loading } = useAuth();

  const navLinks = [
    { href: "/style-forge", label: "StyleForge" },
    { href: "/preview-studio", label: "Preview Studio" },
    { href: "/home", label: "Showcase" },
    { href: "/product", label: "Product" },
    { href: "/how-ai-thinks", label: "How AI Thinks" },
    { href: "/deployments", label: "Versions" },
    { href: "/security", label: "Security" },
    { href: "/integrations", label: "Integrations" },
    { href: "/docs", label: "Docs" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/90 backdrop-blur-3xl border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-[#22D3EE] via-[#A78BFA] to-[#C084FC] rounded-2xl flex items-center justify-center shadow-[0_0_40px_-10px_#22D3EE] transition-all group-hover:scale-105">
              <span className="text-[#020617] font-black text-xl tracking-[-1px]">SF</span>
            </div>
            <span className="font-semibold text-2xl md:text-3xl tracking-[-2px] text-white">StyleForge</span>
          </Link>

          <div className="hidden xl:flex items-center gap-5 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (link.href === "/style-forge" && pathname === "/");
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`transition-colors whitespace-nowrap ${
                    isActive ? "text-[#22D3EE]" : "text-white/80 hover:text-[#22D3EE]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {!loading && (
              <>
                {user ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-3 px-4 py-2 border border-white/20 rounded-2xl hover:border-[#22D3EE]/50 transition-all bg-white/5 cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-black font-bold text-xs flex items-center justify-center">
                        {(user.name || user.email).charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-white/90">
                        {(user.name || user.email).split(" ")[0]}
                      </span>
                      <ChevronDown size={14} className="text-white/50" />
                    </button>

                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-3 w-56 bg-[#0F172A] border border-white/10 rounded-2xl p-2 shadow-2xl z-50">
                        <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                          <div className="text-xs font-semibold text-white truncate">{user.name}</div>
                          <div className="text-[11px] text-white/50 truncate font-mono mt-0.5">{user.email}</div>
                        </div>
                        <Link
                          to="/preview-studio"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded-xl"
                        >
                          <Sparkles size={14} className="text-[#22D3EE]" />
                          <span>Preview Studio</span>
                        </Link>
                        <Link
                          to="/deployments"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded-xl"
                        >
                          <History size={14} className="text-[#A78BFA]" />
                          <span>Versions & Rollback</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-xl mt-1 cursor-pointer"
                        >
                          <LogOut size={14} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={openLoginModal}
                      className="px-5 py-2.5 border border-white/20 rounded-2xl text-sm font-medium hover:border-white/40 transition-all text-white/90 hover:text-white cursor-pointer"
                    >
                      Log in
                    </button>
                    <button
                      type="button"
                      onClick={openRegisterModal}
                      className="px-6 py-2.5 bg-white text-black font-semibold rounded-2xl hover:bg-[#22D3EE] hover:text-white transition-all text-sm shadow-lg shadow-[#22D3EE]/20 cursor-pointer"
                    >
                      Get Started Free
                    </button>
                  </>
                )}
              </>
            )}
          </div>

          <div className="xl:hidden flex items-center gap-3">
            <Link
              to="/preview-studio"
              className="px-4 py-2 bg-[#22D3EE] text-black font-semibold rounded-xl text-xs"
            >
              Studio
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#020617]/98 border-b border-white/10 px-8 py-6 space-y-4">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || (link.href === "/style-forge" && pathname === "/");
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-base font-medium ${
                    isActive ? "text-[#22D3EE]" : "text-white/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              {!user ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openLoginModal();
                    }}
                    className="py-3 text-center border border-white/20 rounded-2xl text-sm font-medium"
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openRegisterModal();
                    }}
                    className="py-3 text-center bg-white text-black font-bold rounded-2xl text-sm"
                  >
                    Register
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="py-2 text-left text-xs text-red-400 font-semibold"
                >
                  Sign Out ({user.name})
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
      <AuthModal />
    </>
  );
}
