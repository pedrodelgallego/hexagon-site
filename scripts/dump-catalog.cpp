// Prints the module catalog as JSON. Used by scripts/build-modules-page.mjs, which compiles it; not part of the CMake build.
#include <iostream>
#include <string>
#include "ModuleCatalog.h"

static std::string quoted(const std::string& s) {
    std::string out = "\"";
    for (char c : s) { if (c == '"' || c == '\\') out += '\\'; if (c == '\n') out += "\\n"; else out += c; }
    return out + "\"";
}

int main() {
    std::cout << "[";
    bool first = true;
    for (const auto& m : hexagon::moduleCatalog()) {
        std::cout << (first ? "" : ",") << "\n{\"type\":" << quoted(m.type) << ",\"category\":" << quoted(m.category) << ",\"help\":" << quoted(m.help)
                  << ",\"audio\":" << m.audio << ",\"group\":" << quoted(m.group) << "}";
        first = false;
    }
    std::cout << "\n]\n";
}
