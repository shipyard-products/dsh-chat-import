// DSH 0.4 stores the directory on the workspace's default environment.
// Older registries have no environment service.
export function workspaceDirectory(registry, workspace) {
  if (!workspace) return ''
  if (!registry?.environments) return workspace.path || workspace.cwd || ''
  if (!workspace.defaultEnvironmentId) return ''
  try {
    const dir = registry.environments.mainDirectory(workspace.defaultEnvironmentId)
    return typeof dir === 'string' ? dir : ''
  } catch {
    // A removed environment must not redirect imports or cleanup to a stale path.
    return ''
  }
}
