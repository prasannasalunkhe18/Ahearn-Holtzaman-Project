'use client'

const PLACEHOLDER_USERS = [
  { name: 'Samruddhi Salunkhe', email: 'ssalunkhe@ahearnholtzman.com', role: 'Admin', lastLogin: '2025-12-23' },
  { name: 'Matthew Ahearn', email: 'mahearn@ahearnholtzman.com', role: 'Admin', lastLogin: '2025-12-20' },
  { name: 'Danny Jones', email: 'djones@ahearnholtzman.com', role: 'Viewer', lastLogin: '2025-12-18' },
  { name: 'David Brewer', email: 'db247b@att.com', role: 'Viewer', lastLogin: '2025-12-23' },
]

export default function UsersPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-wide text-[#1A1A1A]">Users</h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">
            Manage dashboard access for team members and stakeholders.
          </p>
        </div>
        <button className="rounded-md bg-brand-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark-red">
          Invite User
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-[#E8E5E0]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E8E5E0] bg-[#F8F7F5]">
              <th className="px-4 py-3 font-medium text-[#8A8A8A]">Name</th>
              <th className="px-4 py-3 font-medium text-[#8A8A8A]">Email</th>
              <th className="px-4 py-3 font-medium text-[#8A8A8A]">Role</th>
              <th className="px-4 py-3 font-medium text-[#8A8A8A]">Last Login</th>
              <th className="px-4 py-3 font-medium text-[#8A8A8A]" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E5E0]">
            {PLACEHOLDER_USERS.map((user) => (
              <tr key={user.email} className="transition-colors hover:bg-[#F8F7F5]">
                <td className="px-4 py-3 font-medium text-[#1A1A1A]">{user.name}</td>
                <td className="px-4 py-3 text-[#8A8A8A]">{user.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === 'Admin'
                        ? 'bg-brand-red/20 text-red-400'
                        : 'bg-[#F5F4F0] text-[#8A8A8A]'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#8A8A8A]">{user.lastLogin}</td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs text-[#8A8A8A] transition-colors hover:text-brand-red">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
